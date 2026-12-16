const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  describe('addItem', () => {
    test('should add item when valid item is given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].name).toBe('Book');
    });

    test('should set quantity to 1 when quantity is not provided', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(1);
    });

    test('should keep given quantity when new item has quantity', () => {
      // Arrange
      const item = { name: 'Book', price: 50000, quantity: 3 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(3);
    });

    test('should increment quantity when same item is added twice', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);
      cart.addItem(item);

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(2);
    });

    test('should add given quantity when same item is added with quantity', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.addItem({ name: 'Book', price: 50000, quantity: 4 });

      // Assert
      expect(cart.items[0].quantity).toBe(5);
    });

    test('should throw error when item is null', () => {
      // Arrange
      const add = () => cart.addItem(null);

      // Act & Assert
      expect(add).toThrow('Invalid item');
    });

    test('should throw error when item has no name', () => {
      // Arrange
      const add = () => cart.addItem({ price: 1000 });

      // Act & Assert
      expect(add).toThrow('Invalid item');
    });

    test('should throw error when item has no price', () => {
      // Arrange
      const add = () => cart.addItem({ name: 'Book' });

      // Act & Assert
      expect(add).toThrow('Invalid item');
    });

    test('should throw error when price is negative', () => {
      // Arrange
      const add = () => cart.addItem({ name: 'X', price: -1 });

      // Act & Assert
      expect(add).toThrow('Price cannot be negative');
    });
  });

  describe('removeItem', () => {
    test('should remove item when existing item name is given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.removeItem('Book');

      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when removing non-existent item', () => {
      // Arrange
      const remove = () => cart.removeItem('Ghost');

      // Act & Assert
      expect(remove).toThrow('Item not found');
    });
  });

  describe('calculateSubtotal', () => {
    test('should return 0 when cart is empty', () => {
      // Arrange (cart kosong dari beforeEach)

      // Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(0);
    });

    test('should sum price times quantity when cart has many items', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000 });

      // Act
      const subtotal = cart.calculateSubtotal();

      // Assert
      expect(subtotal).toBe(110000);
    });
  });

  describe('calculateTotal', () => {
    test('should return subtotal when no discount and no tax', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const total = cart.calculateTotal();

      // Assert
      expect(total).toBe(100000);
    });

    test('should apply discount when discount rate is given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const total = cart.calculateTotal(0.1);

      // Assert
      expect(total).toBe(90000);
    });

    test('should apply discount then tax when both rates are given', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act (100000 * 0.9 = 90000, lalu * 1.11 = 99900)
      const total = cart.calculateTotal(0.1, 0.11);

      // Assert
      expect(total).toBe(99900);
    });

    test('should throw error when discount rate is out of range', () => {
      // Arrange
      const calculate = () => cart.calculateTotal(1.5);

      // Act & Assert
      expect(calculate).toThrow('Invalid discount rate');
    });

    test('should throw error when tax rate is out of range', () => {
      // Arrange
      const calculate = () => cart.calculateTotal(0, -0.1);

      // Act & Assert
      expect(calculate).toThrow('Invalid tax rate');
    });
  });

  describe('getItemCount', () => {
    test('should return 0 when cart is empty', () => {
      // Arrange (cart kosong dari beforeEach)

      // Act
      const count = cart.getItemCount();

      // Assert
      expect(count).toBe(0);
    });

    test('should sum all quantities when cart has many items', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1, quantity: 3 });
      cart.addItem({ name: 'B', price: 1, quantity: 2 });

      // Act
      const count = cart.getItemCount();

      // Assert
      expect(count).toBe(5);
    });
  });

  describe('clear', () => {
    test('should empty the cart when clear is called', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1 });

      // Act
      cart.clear();

      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
