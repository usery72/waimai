<template>
  <el-container class="outer-container">
    <!-- 顶部 Header -->
    <el-header class="header-wrapper">
      <div class="header-left">
        <span class="header-title">饱了吗</span>
      </div>
      <div class="header-right">
        <el-tag type="success" size="small">饿饿饿</el-tag>
        <span class="header-divider"></span>
        <el-button text type="primary" size="small">我的状态</el-button>
      </div>
    </el-header>

    <el-container>
      <!-- 左侧侧边栏 -->
      <el-aside width="200px" class="aside-wrapper">
        <el-menu
          default-active="1"
          class="aside-menu"
          background-color="#b8c8ed"
          text-color="#397fe0"
          active-text-color="#397fe0"
        >
          <el-menu-item index="1">
            <i class="el-icon-s-home"></i>
            <router-link to="/b/p3" class="menu-link">首页</router-link>
          </el-menu-item>
          <el-menu-item index="2">
            <i class="el-icon-shopping-cart-2"></i>
            <router-link to="/b/p4" class="menu-link">购物车</router-link>
          </el-menu-item>
          <el-menu-item index="3">
            <i class="el-icon-user"></i>
            <router-link to="/b/p5" class="menu-link">我的</router-link>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 主内容区 -->
      <el-main >
        <router-view/>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style scoped>
/* 外层容器 */
.outer-container {
  height: 100vh;
}

/* 顶部 Header */
.header-wrapper {
  background-color: #397fe0;
  color: #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  line-height: 60px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-logo {
  height: 30px;
}

.header-title {
  font-size: 18px;
  font-weight: bold;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-divider {
  width: 1px;
  height: 20px;
  background-color: rgba(0, 0, 0, 0.1);
}

.admin-dropdown {
  cursor: pointer;
}

/* 左侧侧边栏 */
.aside-wrapper {
  background-color: #b8c8ed; 
  color: #bfcbd9;
}

.aside-menu {
  border: none;
}

.menu-link {
  color: inherit;
  text-decoration: none;
}

.menu-link:hover {
  color: inherit;
}

.menu-link.router-link-active {
  color: #ffffff;
  font-weight: bold;
}
/* 主内容区 */
.main-wrapper {
  background-color: #f5f5f5; 
  color: #333;
  padding: 20px;
}


</style>