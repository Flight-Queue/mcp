import zapier from 'zapier-platform-core';

import packageJson from '../package.json' with { type: 'json' };

import mcp from './mcp.js';
import actions from './actions.generated.js';

export default mcp.defineApp({
  version: packageJson.version,
  platformVersion: zapier.version,
  ...actions,
});
