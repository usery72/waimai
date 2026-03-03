<template>
  <div class="order-manager">
    <h2>订单管理</h2>

    <!-- 搜索框 -->
    <div class="search">
      <input
        type="text"
        v-model="searchKeyword"
        placeholder="输入订单号或顾客姓名搜索"
        @input="filterOrders"
      />
    </div>

    <!-- 订单列表 -->
    <div class="order-list">
      <h3>订单列表（共 {{ filteredOrders.length }} 项）</h3>
      <table v-if="filteredOrders.length > 0">
        <thead>
          <tr>
            <th>订单号</th>
            <th>顾客</th>
            <th>金额</th>
            <th>状态</th>
            <th>下单时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in filteredOrders" :key="order.id">
            <td>{{ order.orderNo }}</td>
            <td>{{ order.customer }}</td>
            <td>¥{{ order.total }}</td>
            <td>
              <span :class="statusClass(order.status)">{{ order.status }}</span>
            </td>
            <td>{{ order.time }}</td>
            <td>
              <button
                v-if="order.status !== '已取消'"
                @click="cancelOrder(order.id)"
                class="cancel-btn"
              >
                撤单
              </button>
              <span v-else>已撤单</span>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else>暂无订单</p >
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderManager',
  data() {
    return {
      // 模拟订单数据
      orders: [
        {
          id: 1,
          orderNo: '20240501001',
          customer: '张三',
          total: 98,
          status: '待处理',
          time: '2024-05-01 12:30',
        },
        {
          id: 2,
          orderNo: '20240501002',
          customer: '李四',
          total: 156,
          status: '已完成',
          time: '2024-05-01 13:45',
        },
        {
          id: 3,
          orderNo: '20240502001',
          customer: '王五',
          total: 79,
          status: '待处理',
          time: '2024-05-02 09:20',
        },
        {
          id: 4,
          orderNo: '20240502002',
          customer: '赵六',
          total: 220,
          status: '已取消',
          time: '2024-05-02 14:10',
        },
      ],
      searchKeyword: '',
      filteredOrders: [], // 过滤后的订单
    };
  },
  mounted() {
    // 初始化过滤列表为所有订单
    this.filteredOrders = [...this.orders];
  },
  methods: {
    // 过滤订单（实时搜索）
    filterOrders() {
      const keyword = this.searchKeyword.trim().toLowerCase();
      if (!keyword) {
        this.filteredOrders = [...this.orders];
        return;
      }
      this.filteredOrders = this.orders.filter(
        order =>
          order.orderNo.toLowerCase().includes(keyword) ||
          order.customer.toLowerCase().includes(keyword)
      );
    },

    // 撤单操作
    cancelOrder(orderId) {
      // 找到订单并修改状态
      const order = this.orders.find(o => o.id === orderId);
      if (order && order.status !== '已取消') {
        order.status = '已取消';
        // 重新应用过滤（因为状态变了，过滤列表也需要更新）
        this.filterOrders();
        // 可选：弹出提示
        alert(`订单 ${order.orderNo} 已撤单`);
      }
    },

    // 状态对应的样式类（用于显示不同颜色）
    statusClass(status) {
      return {
        'status-pending': status === '待处理',
        'status-completed': status === '已完成',
        'status-cancelled': status === '已取消',
      };
    },
  },
};
</script>

<style scoped>
.order-manager {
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
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}
th {
  background-color: #f2f2f2;
}
.cancel-btn {
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 5px 10px;
  cursor: pointer;
}
.cancel-btn:hover {
  background-color: #cc0000;
}
.status-pending {
  color: #ffa500;
  font-weight: bold;
}
.status-completed {
  color: #008000;
  font-weight: bold;
}
.status-cancelled {
  color: #999;
  font-weight: bold;
}
</style>