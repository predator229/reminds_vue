export default class MessageModel {
  static async fetchMessages() {
    try {
      const response = await fetch("/path/to/conversation.json");
      const data = await response.json();
      return data.messages;
    } catch (error) {
      console.error("Error fetching messages:", error);
      return [];
    }
  }
}
