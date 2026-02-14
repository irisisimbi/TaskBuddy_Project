<template>
  <div class="app-container">
    <aside class="sidebar">
      <div class="sidebar-top">
        <button class="new-chat-btn">+ New chat</button>
        <nav class="nav-links">
          <div class="nav-item">Search chats</div>
          <div class="nav-item">Images</div>
          <div class="nav-item">Apps</div>
          <div class="nav-item">Codex</div>
          <div class="nav-item">Projects</div>
        </nav>
      </div>
      <div class="sidebar-bottom">
        <div class="user-info">
          <div class="user-avatar">I</div>
          <span>Isimbi Iris</span>
        </div>
        <button class="offer-btn">Claim offer</button>
      </div>
    </aside>

    <main class="main-content">
      <header class="header-bar">
        <div class="logo-area">
          <span class="clock-icon">🕒</span>
          <h1 class="brand-title">TaskBuddy</h1>
        </div>
        <div class="header-actions">
          <button class="share-btn">Share</button>
        </div>
      </header>

      <div class="content-wrapper">
        
        <section v-if="!token" class="task-card login-section">
          <h2>Login</h2>
          <div class="input-group">
            <input v-model="username" placeholder="Username" />
            <input v-model="password" type="password" placeholder="Password" />
            <button class="add-btn" @click="login">Login</button>
          </div>
        </section>

        <section v-if="token" class="task-card">
          <div class="task-input-row">
            <input v-model="task.title" placeholder="New Task" @keyup.enter="addTask" />
            <button class="add-btn" @click="addTask">Add Task</button>
          </div>

          <div class="task-list">
            <div v-for="t in tasks" :key="t.id" class="task-row">
              <span class="task-label">{{ t.title }}</span>
              <div class="actions">
                <span class="complete-link">Complete</span>
                <span class="delete-link" @click="deleteTask(t.id)">Delete</span>
              </div>
            </div>
          </div>
        </section>

        <section class="counter-card">
          <p>Count: {{ count }}</p>
          <div class="counter-btns">
            <button class="increase-btn" @click="count++">Increase</button>
            <button class="circle-btn">+</button>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      token: '',
      tasks: [],
      task: { title: '', priority: 'Low' },
      count: 0 // Local state for the counter shown in the image
    }
  },
  methods: {
    async login() {
      const res = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: this.username, password: this.password })
      });
      const data = await res.json();
      if(data.token) {
        this.token = data.token;
        this.fetchTasks();
      } else {
        alert("Login failed");
      }
    },
    async fetchTasks() {
      const res = await fetch('http://localhost:3000/tasks', {
        headers: { Authorization: this.token }
      });
      this.tasks = await res.json();
    },
    async addTask() {
      if (!this.task.title) return;
      await fetch('http://localhost:3000/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: this.token
        },
        body: JSON.stringify(this.task)
      });
      this.task.title = '';
      this.fetchTasks();
    },
    async deleteTask(id) {
      const res = await fetch(`http://localhost:3000/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: this.token }
      });
      if (res.status === 403) {
        alert("Admin only can delete tasks!");
      }
      this.fetchTasks();
    }
  }
}
</script>

<style>
/* Global Resets */
body, html { margin: 0; padding: 0; height: 100%; font-family: sans-serif; }

.app-container {
  display: flex;
  height: 100vh;
  background-color: #ffffff;
}

/* Sidebar Styling */
.sidebar {
  width: 260px;
  background-color: #202123;
  color: #ececf1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10px;
}

.new-chat-btn {
  background: transparent;
  border: 1px solid #4d4d4f;
  color: white;
  width: 100%;
  text-align: left;
  padding: 12px;
  border-radius: 5px;
  margin-bottom: 20px;
  cursor: pointer;
}

.nav-item {
  padding: 10px;
  margin: 4px 0;
  cursor: pointer;
  border-radius: 5px;
}

.nav-item:hover { background-color: #2a2b32; }

.offer-btn {
  background-color: #10a37f;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 25px;
  width: 100%;
  cursor: pointer;
  margin-top: 10px;
}

/* Main Area */
.main-content { flex: 1; display: flex; flex-direction: column; }

.header-bar {
  display: flex;
  justify-content: space-between;
  padding: 15px 25px;
  border-bottom: 1px solid #e5e5e5;
  align-items: center;
}

.logo-area { display: flex; align-items: center; gap: 10px; }
.brand-title { font-size: 1.2rem; color: #333; margin: 0; }

.content-wrapper {
  padding: 40px;
  max-width: 800px;
  width: 100%;
}

/* Cards & Elements */
.task-card, .counter-card {
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.02);
}

.task-input-row { display: flex; gap: 10px; margin-bottom: 20px; }

input {
  flex: 1;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 5px;
}

.add-btn, .increase-btn {
  background-color: #10a37f; /* Matching the green in your image */
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 5px;
  cursor: pointer;
}

.task-row {
  display: flex;
  justify-content: space-between;
  padding: 15px 5px;
  border-bottom: 1px solid #f0f0f0;
}

.complete-link { color: #10a37f; margin-right: 15px; cursor: pointer; font-weight: 500; }
.delete-link { color: #ef4444; cursor: pointer; font-weight: 500; }

.counter-btns { display: flex; align-items: center; gap: 10px; }
.circle-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
}
</style>