const chalk = require('chalk').default;

const log = (type, message, data = null) => {
  const time = chalk.gray(new Date().toISOString());
  let level;

  switch (type.toUpperCase()) {
    case 'INFO':
      level = chalk.blueBright('[INFO]');
      break;
    case 'VALIDATION_ERROR':
      level = chalk.yellow('[VALIDATION]');
      break;
    case 'AUTH_ERROR':
      level = chalk.redBright('[AUTH]');
      break;
    case 'SYNTAX_ERROR':
      level = chalk.magenta('[SYNTAX]');
      break;
    case 'SERVER_ERROR':
      level = chalk.red('[ERROR]');
      break;
    case 'UNKNOWN_ERROR':
      level = chalk.white.bgRed.bold('[FATAL]');
      break;
    default:
      level = chalk.cyan(`[${type}]`);
  }

  console.log(`${time} ${level} ${chalk.white(message)}`);
  if (data) {
    console.dir(data, { depth: null, colors: true });
  }
};
module.exports = { log };
