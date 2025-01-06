<template>
  <div class="viewer-container">
    <h1>Conversation Viewer</h1>
    <div class="messages">
      <div v-for="(message, index) in messages" :key="index" class="message">
        <p>
          <strong>{{ message.sender }}</strong
          >: {{ message.text }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import MessageModel from "../models/MessageModel";

export default {
  data() {
    return {
      messages: [],
    };
  },
  async mounted() {
    this.messages = await MessageModel.fetchMessages();
  },
};
</script>

<style scoped>
.viewer-container {
  padding: 20px;
}
.messages {
  border: 1px solid #ddd;
  padding: 10px;
  max-height: 500px;
  overflow-y: scroll;
}
.message {
  margin-bottom: 10px;
}
</style>
