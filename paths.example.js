// List of URLs and scenarios for dxp-testing scripts.

const scenarios = [
  {
    label: 'Homepage',
    url: '',
  },
  {
    label: 'Component library',
    url: 'component-library',
  },
  {
    label: 'News and events page',
    url: 'news-and-events',
  },
  {
    label: 'Media centre',
    url: 'news-and-events/media-centre',
  },
  {
    label: 'Calendar',
    url: 'news-and-events/calendar',
    properties: {
      readySelector: '.calendar-year-view',
    },
  },
  {
    label: 'L1 page',
    url: 'what-we-do',
    properties: {
      removeSelectors: ['#paragraph-186691'],
    },
  },
  {
    label: 'L2 page',
    url: 'about/our-people',
  },
];

const urls = scenarios.map(s => s.url);

module.exports = { urls, scenarios };