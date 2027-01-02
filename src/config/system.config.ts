const sysConfig = {
  version: __APP_VERSION__,
  buildDate: __BUILD_DATE__,
  buildHash: __BUILD_HASH__,
  contributorsMain: [
    {
      ghid: 'wsxaiolin',
      plid: '12345',
      nickName: 'wsxaiolin',
      email: 'xiegushi2022@outlook.com',
    },
  ],
  contributors: [
    // TODO: Complete the contributor list.
    {
      plid: '12345',
      nickName: 'wsxaiolin',
    },
  ],
  links: {
    github: 'https://github.com/NetLogo-Mobile/plweb2',
    forum: 'https://pl.turtlesim.com',
  },
  allowedOrigin: [
    'https://pl.turtlesim.com',
    'https://physicslab.turtlesim.com',
    'https://plweb.turtlesim.com',
    'https://netlogo-mobile.github.io',
  ],
}

export default sysConfig
