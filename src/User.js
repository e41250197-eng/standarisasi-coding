const MIN_AGE = 0;
const MAX_AGE = 150;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Memeriksa apakah nama kosong atau hanya berisi spasi.
 * @param {string} name - Nama yang diperiksa.
 * @returns {boolean} true jika nama tidak valid.
 */
function isBlankName(name) {
  return !name || name.trim() === '';
}

/**
 * Memeriksa format alamat email.
 * @param {string} email - Email yang diperiksa.
 * @returns {boolean} true jika email berformat valid.
 */
function isValidEmail(email) {
  return Boolean(email) && EMAIL_PATTERN.test(email);
}

/**
 * Memeriksa apakah umur berada di luar rentang yang diizinkan.
 * @param {number} age - Umur yang diperiksa.
 * @returns {boolean} true jika umur di bawah MIN_AGE atau di atas MAX_AGE.
 */
function isAgeOutOfRange(age) {
  return age < MIN_AGE || age > MAX_AGE;
}

/** Representasi pengguna dengan data yang sudah divalidasi. */
class User {
  /**
   * Membuat pengguna baru.
   * @param {string} name - Nama pengguna (wajib, tidak boleh kosong).
   * @param {string} email - Alamat email dengan format valid.
   * @param {number} age - Umur antara 0 dan 150.
   * @throws {Error} 'Name required', 'Invalid email', atau 'Invalid age'.
   */
  constructor(name, email, age) {
    if (isBlankName(name)) {
      throw new Error('Name required');
    }
    if (!isValidEmail(email)) {
      throw new Error('Invalid email');
    }
    if (isAgeOutOfRange(age)) {
      throw new Error('Invalid age');
    }
    this.name = name;
    this.email = email;
    this.age = age;
  }

  /**
   * Mengambil nama pengguna.
   * @returns {string} Nama pengguna.
   */
  getName() {
    return this.name;
  }

  /**
   * Mengambil alamat email pengguna.
   * @returns {string} Alamat email pengguna.
   */
  getEmail() {
    return this.email;
  }

  /**
   * Mengambil umur pengguna.
   * @returns {number} Umur pengguna.
   */
  getAge() {
    return this.age;
  }
}

module.exports = User;
