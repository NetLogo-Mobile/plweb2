import { test, expect } from './fixtures'
import { injectLoginStateWithoutNavigation, waitForPageReady } from './test-helpers'

const userId = '6666ff550b5f97d6e49d12d7'
const activityId = '64a84559744ed757b46f8917'

function activityData() {
  return {
    ID: activityId,
    Subject: { English: 'Daily sign-in', Chinese: '每日签到' },
    Contents: [{ English: 'Sign in each day to collect a reward.' }],
    StartDate: '2026-07-01T00:00:00',
    FinishDate: '2027-07-29T00:00:00',
    TargetText: { English: '', Chinese: '' },
    TargetLink: { English: '', Chinese: '' },
    Items: [
      {
        Bonuses: { Gold: 200 },
        Condition: 'Attendance',
        Counter: 1,
        Counters: {},
        Description: null,
        Local: false,
      },
    ],
    IsAttendance: true,
    IsDaily: false,
  }
}

function statistic(available: number[] = []) {
  return {
    Activities: [
      {
        ActivityID: activityId,
        Avails: available,
        Counters: [1],
        Expiration: '2027-07-29T00:00:00',
        Finished: false,
        Gains: [],
        LastModified: '2026-12-12T00:00:00',
      },
    ],
  }
}

function envelope(Data: unknown, extra: Record<string, unknown> = {}) {
  return { json: { Status: 200, Message: '', ...extra, Data } }
}

test.describe('每日活动', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      ;(
        window as unknown as { __DISABLE_REQUEST_THROTTLE__: boolean }
      ).__DISABLE_REQUEST_THROTTLE__ = true
    })
  })

  test('可查看活动并领取可用奖励', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)

    await page.route('**/api/Users/Authenticate', async (route) => {
      const token = route.request().headers()['x-api-token']
      await route.fulfill(
        envelope(
          token
            ? {
                User: {
                  ID: userId,
                  Nickname: 'TestUser',
                  Avatar: 1,
                  Gold: 100,
                  Diamond: 50,
                  Level: 5,
                  IsBinded: true,
                },
              }
            : {
                User: { ID: userId, Nickname: null, Avatar: 0 },
                Library: { Blocks: [] },
              },
        ),
      )
    })

    await page.route('**/api/Users/SyncActivities', async (route) => {
      await route.fulfill(
        envelope({
          Activities: [activityData()],
          Statistic: statistic([0]),
        }),
      )
    })

    let claimCount = 0
    await page.route('**/api/Users/ReceiveBonus', async (route) => {
      const body = route.request().postDataJSON()
      expect(body.ActivityID).toBe(activityId)
      expect(body.Index).toBe(0)
      expect(body.Statistic.Activities[0].ActivityID).toBe(activityId)
      claimCount++
      await route.fulfill(
        envelope({
          Activities: [activityData()],
          Statistic: {
            Activities: [
              {
                ...statistic().Activities[0],
                Gains: [0],
              },
            ],
          },
          User: {
            ID: userId,
            Nickname: 'TestUser',
            Avatar: 1,
            Gold: 300,
            Diamond: 50,
            Level: 5,
            IsBinded: true,
          },
        }),
      )
    })

    await page.goto('/')
    await waitForPageReady(page)
    await page.getByTestId('open-activities').click()

    const dialog = page.getByTestId('activities-dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { name: '活动说明' })).toBeVisible()
    await expect(dialog.getByText('Sign in each day to collect a reward.')).toBeVisible()
    await expect(dialog.getByRole('button', { name: '领取奖励' })).toBeEnabled()
    await expect(dialog.getByRole('button', { name: '关闭活动' })).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await expect(dialog.getByRole('button', { name: '领取奖励' })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(dialog.getByRole('button', { name: '关闭活动' })).toBeFocused()
    await dialog.getByRole('button', { name: '领取奖励' }).click()
    await expect(dialog.getByRole('button', { name: '已领取' })).toBeDisabled()
    expect(claimCount).toBe(1)
    await expect(page.locator('.username')).toHaveText('TestUser')

    await page.setViewportSize({ width: 390, height: 844 })
    const bounds = await dialog.boundingBox()
    expect(bounds?.width).toBeLessThanOrEqual(390)
    await dialog.getByRole('button', { name: '关闭活动' }).click()
    await expect(dialog).toHaveCount(0)
    await expect(page.getByTestId('open-activities')).toBeFocused()
    await page.getByTestId('open-activities').click()
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(page.getByTestId('open-activities')).toBeFocused()
  })

  test('匿名用户登录后自动同步活动', async ({ page }) => {
    let syncCount = 0
    await page.route('**/api/Users/Authenticate', async (route) => {
      const body = route.request().postDataJSON()
      if (body.Login) {
        await route.fulfill(
          envelope(
            {
              User: {
                ID: userId,
                Nickname: 'TestUser',
                Avatar: 1,
                Gold: 100,
                Diamond: 50,
                Level: 5,
                IsBinded: true,
              },
              Statistic: {},
              Library: { Blocks: [] },
            },
            { Token: 'signed-in-token', AuthCode: 'signed-in-auth-code' },
          ),
        )
      } else {
        await route.fulfill(
          envelope({
            User: { ID: userId, Nickname: null, Avatar: 0 },
            Library: { Blocks: [] },
          }),
        )
      }
    })
    await page.route('**/api/Users/SyncActivities', async (route) => {
      syncCount++
      await route.fulfill(envelope({ Activities: [], Statistic: statistic() }))
    })

    await page.goto('/')
    await waitForPageReady(page)
    const cookieNotice = page.getByRole('button', { name: 'Got it', exact: true })
    if (await cookieNotice.isVisible()) await cookieNotice.click()
    await page.getByTestId('open-activities').click()

    const activitiesDialog = page.getByTestId('activities-dialog')
    await expect(
      activitiesDialog.getByText('Sign in to view activities and claim rewards'),
    ).toBeVisible()
    await expect(activitiesDialog.getByRole('button', { name: 'Sign in' })).toBeVisible()
    expect(syncCount).toBe(0)

    await activitiesDialog.getByRole('button', { name: 'Sign in' }).click()
    const loginDialog = page.getByTestId('login-dialog')
    await expect(loginDialog).toBeVisible()
    await page.locator('input[name="username"]').fill('alice@example.com')
    await page.locator('input[name="password"]').fill('example-password')
    await loginDialog.getByTestId('login-submit').click()

    await expect(activitiesDialog.getByText('There are no activities right now')).toBeVisible()
    expect(syncCount).toBe(1)
  })
})
