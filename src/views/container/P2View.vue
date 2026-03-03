<template>
  <div class="p2-view">
    <h2>商家菜品管理</h2>

    <!-- 添加菜品表单 -->
    <div class="add-form">
      <h3>添加新菜品</h3>
      <form @submit.prevent="addDish">
        <input type="text" v-model="newDish.name" placeholder="菜品名称" required />
        <input type="number" v-model="newDish.price" placeholder="价格" required />
        <input type="text" v-model="newDish.description" placeholder="描述" />
        <button type="submit">添加</button>
      </form>
    </div>

    <!-- 菜品列表 -->
    <div class="dish-list">
      <h3>现有菜品（共 {{ dishes.length }} 项）</h3>
      <ul>
        <li v-for="dish in dishes" :key="dish.id" class="dish-item">
          <!-- 编辑模式 -->
          <div v-if="editingId === dish.id" class="edit-mode">
            <input type="text" v-model="editForm.name" placeholder="名称" />
            <input type="number" v-model="editForm.price" placeholder="价格" />
            <input type="text" v-model="editForm.description" placeholder="描述" />
            <button @click="saveEdit(dish.id)">保存</button>
            <button @click="cancelEdit">取消</button>
          </div>

          <!-- 查看模式 -->
          <div v-else class="view-mode">
            <div>
              <strong>{{ dish.name }}</strong> - ¥{{ dish.price }}
              <p v-if="dish.description">{{ dish.description }}</p >
            </div>
            <div>
              <button @click="startEdit(dish)">编辑</button>
              <button @click="deleteDish(dish.id)">删除</button>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'P2View',
  computed: {
    dishes() {
      return this.$store.state.dishes;
    }
  },
  data() {
    return {
      newDish: { name: '', price: '', description: '' },
      editingId: null,
      editForm: { name: '', price: '', description: '' }
    };
  },
  methods: {
    addDish() {
      if (!this.newDish.name || !this.newDish.price) return;
      const dish = {
        id: Date.now(),
        name: this.newDish.name,
        price: Number(this.newDish.price),
        description: this.newDish.description || ''
      };
      this.$store.commit('addDish', dish);
      this.newDish = { name: '', price: '', description: '' };
    },
    deleteDish(id) {
      if (confirm('确定删除该菜品吗？')) {
        this.$store.commit('removeDish', id);
        if (this.editingId === id) this.cancelEdit();
      }
    },
    startEdit(dish) {
      this.editingId = dish.id;
      this.editForm = { ...dish };
    },
    saveEdit(id) {
      if (!this.editForm.name || !this.editForm.price) {
        alert('名称和价格不能为空');
        return;
      }
      this.$store.commit('updateDish', { ...this.editForm, id });
      this.cancelEdit();
    },
    cancelEdit() {
      this.editingId = null;
      this.editForm = { name: '', price: '', description: '' };
    }
  }
};
</script>

<style scoped>
.p2-view {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}
.add-form {
  background: #f5f5f5;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}
.add-form input {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.add-form button {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.dish-list ul {
  list-style: none;
  padding: 0;
}
.dish-item {
  border-bottom: 1px solid #eee;
  padding: 10px 0;
}
.view-mode {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.view-mode button {
  margin-left: 5px;
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.view-mode button:first-of-type {
  background: #ffc107;
  color: #333;
}
.view-mode button:last-of-type {
  background: #ff4444;
  color: white;
}
.edit-mode input {
  margin-right: 5px;
  padding: 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.edit-mode button {
  margin-right: 5px;
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.edit-mode button:first-of-type {
  background: #28a745;
  color: white;
}
.edit-mode button:last-of-type {
  background: #6c757d;
  color: white;
}
</style>