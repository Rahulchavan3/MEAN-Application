const bcrypt = require('bcrypt');
const SALT_ROUNDS = 10;

exports.hash = async (plain) => {
  return bcrypt.hash(plain, SALT_ROUNDS);
};

exports.compare = async (plain, hash) => {
  return bcrypt.compare(plain, hash);
};
