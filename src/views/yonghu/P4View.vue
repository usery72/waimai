<template>
  <div class="p4-view">
    <h2>购物车</h2>
    <div v-if="cart.length === 0" class="empty-cart">
      购物车空空如也，<router-link to="/b/p5">去点菜</router-link>
    </div>
    <div v-else>
      <div v-for="item in cart" :key="item.id" class="cart-item">
        <div class="item-info">
          <span class="item-name">{{ item.name }}</span>
          <span class="item-price">¥{{ item.price }}</span>
        </div>
        <div class="item-quantity">
          <button @click="decreaseQuantity(item)">−</button>
          <input
            type="number"
            v-model.number="item.quantity"
            @change="updateQuantity(item)"
            min="1"
          />
          <button @click="increaseQuantity(item)">+</button>
        </div>
        <div class="item-subtotal">
          ¥{{ item.price * item.quantity }}
        </div>
        <button class="remove-btn" @click="removeItem(item.id)">删除</button>
      </div>
      <div class="cart-total">
        总计：¥{{ totalPrice }}
      </div>
      <div class="cart-actions">
        <button @click="clearCart" class="clear-btn">清空购物车</button>
        <button class="checkout-btn">去结算</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'P4View',
  computed: {
    cart() {
      return this.$store.state.cart;
    },
    totalPrice() {
      return this.$store.getters.totalPrice;
    }
  },
  methods: {
    increaseQuantity(item) {
      this.$store.commit('updateCartItemQuantity', {
        id: item.id,
        newQuantity: item.quantity + 1
      });
    },
    decreaseQuantity(item) {
      this.$store.commit('updateCartItemQuantity', {
        id: item.id,
        newQuantity: item.quantity - 1
      });
    },
    updateQuantity(item) {
      let q = parseInt(item.quantity);
      if (isNaN(q) || q < 1) q = 1;
      this.$store.commit('updateCartItemQuantity', {
        id: item.id,
        newQuantity: q
      });
    },
    removeItem(id) {
      this.$store.commit('removeFromCart', id);
    },
    clearCart() {
      this.$store.commit('clearCart');
    }
  }
};
</script>

<style scoped>
.p4-view {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}
.empty-cart {
  text-align: center;
  padding: 40px;
  font-size: 1.2em;
}
.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
  padding: 15px 0;
}
.item-info {
  flex: 2;
}
.item-name {
  font-weight: bold;
  margin-right: 10px;
}
.item-price {
  color: #f60;
}
.item-quantity {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 5px;
}
.item-quantity button {
  width: 30px;
  height: 30px;
  background: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
}
.item-quantity input {
  width: 50px;
  text-align: center;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 5px;
}
.item-subtotal {
  flex: 1;
  font-weight: bold;
}
.remove-btn {
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
}
.cart-total {
  text-align: right;
  font-size: 1.3em;
  font-weight: bold;
  margin: 20px 0;
}
.cart-actions {
  display: flex;
  justify-content: space-between;
}
.clear-btn {
  background: #6c757d;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
}
.checkout-btn {
  background: #28a745;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
}
</style>