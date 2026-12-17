const DEFAULT_QUANTITY = 1;
const MIN_RATE = 0;
const MAX_RATE = 1;

/**
 * Memeriksa apakah item tidak lengkap (kosong, tanpa nama, atau tanpa harga).
 * @param {object} item - Item yang diperiksa.
 * @returns {boolean} true jika item tidak lengkap.
 */
function isMalformedItem(item) {
  return !item || !item.name || item.price == null;
}

/**
 * Memvalidasi data item sebelum dimasukkan ke keranjang.
 * @param {{name: string, price: number}} item - Item yang divalidasi.
 * @throws {Error} 'Invalid item' atau 'Price cannot be negative'.
 */
function assertValidItem(item) {
  if (isMalformedItem(item)) {
    throw new Error('Invalid item');
  }
  if (item.price < 0) {
    throw new Error('Price cannot be negative');
  }
}

/**
 * Memastikan tarif (diskon/pajak) berada pada rentang 0 sampai 1.
 * @param {number} rate - Tarif yang diperiksa.
 * @param {string} message - Pesan error jika tarif tidak valid.
 * @throws {Error} Dengan pesan yang diberikan.
 */
function assertRate(rate, message) {
  if (rate < MIN_RATE || rate > MAX_RATE) {
    throw new Error(message);
  }
}

/** Keranjang belanja untuk mengelola daftar item dan menghitung total harga. */
class ShoppingCart {
  /** Membuat keranjang belanja kosong. */
  constructor() {
    this.items = [];
  }

  /**
   * Menambahkan item; jika nama sudah ada, jumlahnya ditambahkan.
   * @param {{name: string, price: number, quantity?: number}} item - Item baru.
   * @throws {Error} Jika item tidak valid atau harga negatif.
   */
  addItem(item) {
    assertValidItem(item);
    const quantity = item.quantity || DEFAULT_QUANTITY;
    const existingItem = this.items.find(
      (cartItem) => cartItem.name === item.name
    );
    if (existingItem) {
      existingItem.quantity += quantity;
      return;
    }
    this.items.push({ ...item, quantity });
  }

  /**
   * Menghapus item dari keranjang berdasarkan nama.
   * @param {string} name - Nama item yang akan dihapus.
   * @throws {Error} 'Item not found' jika item tidak ditemukan.
   */
  removeItem(name) {
    const index = this.items.findIndex((cartItem) => cartItem.name === name);
    if (index === -1) {
      throw new Error('Item not found');
    }
    this.items.splice(index, 1);
  }

  /**
   * Menghitung subtotal seluruh item di keranjang.
   * @returns {number} Subtotal harga.
   */
  calculateSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  /**
   * Menghitung total akhir setelah diskon dan pajak, dibulatkan.
   * @param {number} [discountRate=0] - Diskon (0 sampai 1).
   * @param {number} [taxRate=0] - Pajak (0 sampai 1).
   * @returns {number} Total akhir.
   * @throws {Error} 'Invalid discount rate' atau 'Invalid tax rate'.
   */
  calculateTotal(discountRate = 0, taxRate = 0) {
    assertRate(discountRate, 'Invalid discount rate');
    assertRate(taxRate, 'Invalid tax rate');
    const afterDiscount = this.calculateSubtotal() * (1 - discountRate);
    return Math.round(afterDiscount * (1 + taxRate));
  }

  /**
   * Menghitung jumlah total kuantitas item di keranjang.
   * @returns {number} Total kuantitas item.
   */
  getItemCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /** Mengosongkan seluruh isi keranjang belanja. */
  clear() {
    this.items = [];
  }
}

module.exports = ShoppingCart;
