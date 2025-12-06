const fs = require('fs').promises;
const path = require('path');

const USERS_FILE_PATH = path.join(__dirname, '..', 'data', 'users.json');

async function getUsers() {
  try {
    const data = await fs.readFile(USERS_FILE_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    throw new Error(`Ошибка чтения файла с пользователями: ${error.message}`);
  }
}

module.exports = {
  getUsers
};