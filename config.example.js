const config = {
  'id': 'malcomio-visual-regression',
  'scenarios': [],
  'scenarioDefaults': {
    'delay': 4000,
    'mismatchThreshold': 1,
    'removeSelectors': ['.cc-cookies'],
  },
  'paths': {
    'bitmaps_reference': 'backstop_data/bitmaps_reference',
    'bitmaps_test': 'backstop_data/bitmaps_test',
    'engine_scripts': 'backstop_data/engine_scripts',
    'html_report': 'backstop_data/html_report',
    'ci_report': 'backstop_data/ci_report',
  },
  'report': ['browser', 'CI'],
  'engine': 'puppeteer',
  'engineOptions': {
    'args': ['--no-sandbox'],
  },
  'debug': false,
  'debugWindow': false,
};

module.exports = { config };
