<template>
  <div class="p3-view">
    <h2>点菜</h2>

    <!-- 搜索框 -->
    <div class="search">
      <input
        type="text"
        v-model="searchKeyword"
        placeholder="搜索菜品名称或描述"
      />
    </div>

    <!-- 菜品列表 -->
    <div class="dish-list">
      <div v-for="dish in filteredDishes" :key="dish.id" class="dish-card">
        <h3>{{ dish.name }}</h3>
        <p class="price">¥{{ dish.price }}</p >
        <p class="desc">{{ dish.description }}</p >
        <button @click="addToCart(dish)">加入购物车</button>
      </div>
    </div>

    <!-- 快捷跳转购物车 -->
    <div class="cart-summary">
      <router-link to="/b/p4">去购物车 ({{ cartTotal }}件)</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'P3View',
  data() {
    return {
      searchKeyword: ''
    };
  },
  computed: {
    dishes() {
      return this.$store.state.dishes;
    },
    filteredDishes() {
      const keyword = this.searchKeyword.trim().toLowerCase();
      if (!keyword) return this.dishes;
      return this.dishes.filter(dish =>
        dish.name.toLowerCase().includes(keyword) ||
        (dish.description && dish.description.toLowerCase().includes(keyword))
      );
    },
    cartTotal() {
      return this.$store.getters.cartTotal;
    }
  },
  methods: {
    addToCart(dish) {
      this.$store.commit('addToCart', dish);
    }
  }
};
</script>

<style scoped>
.p3-view {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
.search input {
  width: 100%;
  padding: 8px;
  margin-bottom: 20px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.dish-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
.dish-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 15px;
  text-align: center;
}
.price {
  color: #f60;
  font-weight: bold;
  font-size: 1.2em;
}
.desc {
  color: #666;
  font-size: 0.9em;
  height: 40px;
}
button {
  background: #42b983;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #3aa876;
}
.cart-summary {
  margin-top: 20px;
  text-align: right;
}
.cart-summary a {
  background: #ffc107;
  color: #333;
  padding: 10px 20px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: bold;
}
</style>