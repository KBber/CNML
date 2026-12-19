import fs from 'node:fs';
import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

const envChrome = process.env.CHROME_PATH;
const winChrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

if (envChrome && fs.existsSync(envChrome)) {
  Config.setBrowserExecutable(envChrome);
} else if (process.platform === 'win32' && fs.existsSync(winChrome)) {
  Config.setBrowserExecutable(winChrome);
}
