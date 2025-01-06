/* eslint-disable vue/multi-word-component-names */
<template>
  <div class="login">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <label for="token">Enter Token</label>
      <input type="text" v-model="token" id="token" required />
      <button type="submit">Login</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "LoginPage",
  data() {
    return {
      token: "",
    };
  },
  methods: {
    handleLogin() {
      // Logique pour vérifier le token
      if (this.token === "12345") {
        this.$router.push("/chat"); // Redirige vers la vue de la discussion
      } else {
        alert("Invalid token");
      }
    },
  },
};
</script>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 50px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

input {
  padding: 8px;
  font-size: 16px;
}

button {
  padding: 8px 16px;
  background-color: #5a67d8;
  color: white;
  border: none;
  cursor: pointer;
}
button:hover {
  background-color: #4c51c6;
}
</style>
