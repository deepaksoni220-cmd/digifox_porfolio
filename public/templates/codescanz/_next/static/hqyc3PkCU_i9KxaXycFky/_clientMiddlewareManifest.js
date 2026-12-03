self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/templates\\/codescanz(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/(\\/?index|\\/?index\\.json))?[\\/#\\?]?$",
    "originalSource": "/"
  },
  {
    "regexp": "^\\/templates\\/codescanz(?:\\/(_next\\/data\\/[^/]{1,}))?\\/robot-view(\\.json)?[\\/#\\?]?$",
    "originalSource": "/robot-view"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()