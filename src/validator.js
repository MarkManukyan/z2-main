class Validator {
  validateUsername(username) {
    const validator = require('../src/validateUsername');
    return validator(username);
  }
}

exports = Validator;
