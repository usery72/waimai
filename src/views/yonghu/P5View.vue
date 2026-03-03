<template>
  <div class="user-auth">
    <h2>用户中心</h2>

    <!-- 选项卡 -->
    <div class="tabs">
      <button :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'">登录</button>
      <button :class="{ active: activeTab === 'register' }" @click="activeTab = 'register'">注册</button>
      <button :class="{ active: activeTab === 'changePwd' }" @click="activeTab = 'changePwd'">修改密码</button>
    </div>

    <!-- 登录表单 -->
    <div v-if="activeTab === 'login'" class="form">
      <h3>登录</h3>
      <input type="text" v-model="loginForm.username" placeholder="用户名" />
      <input type="password" v-model="loginForm.password" placeholder="密码" />
      <button @click="login">登录</button>
      <p v-if="loginMessage" :class="loginSuccess ? 'success' : 'error'">{{ loginMessage }}</p >
    </div>

    <!-- 注册表单 -->
    <div v-if="activeTab === 'register'" class="form">
      <h3>注册</h3>
      <input type="text" v-model="registerForm.username" placeholder="用户名" />
      <input type="password" v-model="registerForm.password" placeholder="密码" />
      <input type="password" v-model="registerForm.confirmPassword" placeholder="确认密码" />
      <button @click="register">注册</button>
      <p v-if="registerMessage" :class="registerSuccess ? 'success' : 'error'">{{ registerMessage }}</p >
    </div>

    <!-- 修改密码表单 -->
    <div v-if="activeTab === 'changePwd'" class="form">
      <h3>修改密码</h3>
      <div v-if="!isLoggedIn">
        <p class="error">请先登录</p >
      </div>
      <div v-else>
        <input type="password" v-model="changePwdForm.oldPassword" placeholder="旧密码" />
        <input type="password" v-model="changePwdForm.newPassword" placeholder="新密码" />
        <input type="password" v-model="changePwdForm.confirmNewPassword" placeholder="确认新密码" />
        <button @click="changePassword">确认修改</button>
        <p v-if="changePwdMessage" :class="changePwdSuccess ? 'success' : 'error'">{{ changePwdMessage }}</p >
      </div>
    </div>

    <!-- 当前登录状态 -->
    <div class="status" v-if="isLoggedIn">
      当前登录用户：<strong>{{ currentUser }}</strong>
      <button @click="logout">退出登录</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserAuth',
  data() {
    return {
      activeTab: 'login', // 当前选项卡：login / register / changePwd

      // 登录表单
      loginForm: {
        username: '',
        password: '',
      },
      loginMessage: '',
      loginSuccess: false,

      // 注册表单
      registerForm: {
        username: '',
        password: '',
        confirmPassword: '',
      },
      registerMessage: '',
      registerSuccess: false,

      // 修改密码表单
      changePwdForm: {
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: '',
      },
      changePwdMessage: '',
      changePwdSuccess: false,

      // 当前登录用户（从 localStorage 读取）
      currentUser: localStorage.getItem('currentUser') || '',
    };
  },
  computed: {
    // 是否已登录
    isLoggedIn() {
      return !!this.currentUser;
    },
  },
  watch: {
    // 监听 currentUser 变化，同步到 localStorage
    currentUser(newVal) {
      if (newVal) {
        localStorage.setItem('currentUser', newVal);
      } else {
        localStorage.removeItem('currentUser');
      }
    },
  },
  methods: {
    // 获取所有用户（从 localStorage）
    getUsers() {
      const users = localStorage.getItem('users');
      return users ? JSON.parse(users) : [];
    },
    // 保存用户数组到 localStorage
    saveUsers(users) {
      localStorage.setItem('users', JSON.stringify(users));
    },

    // 登录
    login() {
      const { username, password } = this.loginForm;
      if (!username || !password) {
        this.loginMessage = '用户名和密码不能为空';
        this.loginSuccess = false;
        return;
      }
      const users = this.getUsers();
      const user = users.find(u => u.username === username && u.password === password);
      if (user) {
        this.currentUser = username;
        this.loginMessage = '登录成功！';
        this.loginSuccess = true;
        // 清空表单
        this.loginForm.username = '';
        this.loginForm.password = '';
      } else {
        this.loginMessage = '用户名或密码错误';
        this.loginSuccess = false;
      }
    },

    // 注册
    register() {
      const { username, password, confirmPassword } = this.registerForm;
      if (!username || !password || !confirmPassword) {
        this.registerMessage = '请填写所有字段';
        this.registerSuccess = false;
        return;
      }
      if (password !== confirmPassword) {
        this.registerMessage = '两次密码不一致';
        this.registerSuccess = false;
        return;
      }
      const users = this.getUsers();
      if (users.some(u => u.username === username)) {
        this.registerMessage = '用户名已存在';
        this.registerSuccess = false;
        return;
      }
      // 新用户明文存密码
      const newUser = { username, password };
      users.push(newUser);
      this.saveUsers(users);
      this.registerMessage = '注册成功，请登录';
      this.registerSuccess = true;
      // 清空表单
      this.registerForm.username = '';
      this.registerForm.password = '';
      this.registerForm.confirmPassword = '';
      // 自动切换到登录选项卡（可选）
      setTimeout(() => {
        this.activeTab = 'login';
      }, 1500);
    },

    // 修改密码
    changePassword() {
      const { oldPassword, newPassword, confirmNewPassword } = this.changePwdForm;
      if (!oldPassword || !newPassword || !confirmNewPassword) {
        this.changePwdMessage = '请填写所有字段';
        this.changePwdSuccess = false;
        return;
      }
      if (newPassword !== confirmNewPassword) {
        this.changePwdMessage = '新密码两次输入不一致';
        this.changePwdSuccess = false;
        return;
      }
      const users = this.getUsers();
      const user = users.find(u => u.username === this.currentUser);
      if (!user) {
        this.changePwdMessage = '用户不存在，请重新登录';
        this.changePwdSuccess = false;
        return;
      }
      if (user.password !== oldPassword) {
        this.changePwdMessage = '旧密码错误';
        this.changePwdSuccess = false;
        return;
      }
      // 更新密码
      user.password = newPassword;
      this.saveUsers(users);
      this.changePwdMessage = '密码修改成功';
      this.changePwdSuccess = true;
      // 清空表单
      this.changePwdForm.oldPassword = '';
      this.changePwdForm.newPassword = '';
      this.changePwdForm.confirmNewPassword = '';
    },

    // 退出登录
    logout() {
      this.currentUser = '';
    },
  },
};
</script>

<style scoped>
.user-auth {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.tabs {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}
.tabs button {
  flex: 1;
  padding: 10px;
  border: none;
  background: #f0f0f0;
  cursor: pointer;
  border-radius: 4px 4px 0 0;
}
.tabs button.active {
  background: #42b983;
  color: white;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.form input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.form button {
  padding: 10px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.form button:hover {
  background: #3aa876;
}
.success {
  color: green;
}
.error {
  color: red;
}
.status {
  margin-top: 20px;
  padding: 10px;
  background: #e7f3e7;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.status button {
  padding: 5px 10px;
  background: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>