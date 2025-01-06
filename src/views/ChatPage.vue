<template>
  <div class="chat-container">
    <div v-if="loading" class="waiter">
      <div class="spinner"></div>
      <p>Loading messages...</p>
    </div>
    <div v-else>
      <div class="chat-header">
        <h2>Messenger Viewer</h2>
        <hr />
        <button @click="toggleHeaderActions" class="toggle-header-actions">
          {{
            isHeaderActionsOpen ? "Masquer les options" : "Afficher les options"
          }}
        </button>
        <div v-if="isHeaderActionsOpen" class="header-actions features">
          <div class="action-item">
            <select
              v-model="sortOrder"
              id="sort-options"
              @change="sortMessages"
            >
              <option value="asc">Du plus ancien</option>
              <option value="desc">Du plus récent</option>
            </select>
          </div>
          <div class="action-item">
            <div class="participants-list">
              <span
                v-for="(participant, index) in participants"
                :key="index"
                class="participant-dot"
                :class="{
                  selectedOne: participant.name === selectedCharacter,
                  notSelected: participant.name !== selectedCharacter,
                }"
                @click="selectCharacter(participant)"
              >
                {{ participant.name }}
              </span>
            </div>
          </div>
          <div class="action-item">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Rechercher un message"
            />
            <button @click="filterMessages">Rechercher</button>
          </div>
        </div>
        <hr />
      </div>

      <div v-if="showSearchResultsModal" class="modal">
        <div class="modal-content">
          <h3>Résultats de la recherche</h3>
          <div v-if="searchResults.length">
            <ul>
              <li
                v-for="(result, index) in searchResults"
                :key="index"
                style="float-left"
              >
                <a href="#" @click.prevent="scrollToMessage(result)">
                  {{ result.content }}
                </a>
              </li>
            </ul>
          </div>
          <div v-else>
            <p>Pas de résultats trouvés.</p>
          </div>
          <button @click="closeSearchResultsModal">Fermer</button>
        </div>
      </div>

      <div v-if="showCharacterModal" class="modal">
        <div class="modal-content">
          <h3>Qui es tu ?</h3>
          <div
            v-for="(participant, index) in participants"
            :key="index"
            class="participant-option"
            @click="selectCharacter(participant)"
          >
            <span>{{ participant.name }}</span>
          </div>
        </div>
      </div>

      <br />
      <div class="message-list" ref="messageList">
        <div
          v-for="(message, index) in filteredMessages"
          :key="index"
          :id="'message-' + index"
          class="message-item"
          :class="{
            'message-sent': message.sender_name === selectedCharacter,
            'message-received': message.sender_name !== selectedCharacter,
          }"
          @click="toggleTimestamp(index)"
        >
          <span class="sender" id="#{{index}}">
            {{
              message.sender_name === selectedCharacter
                ? "You"
                : message.sender_name
            }}
          </span>
          <div class="message-content" v-if="message.content !== ''">
            <span>{{ message.content }}</span>
          </div>
          <div
            v-if="message.photos?.length"
            :class="{
              'element-right': message.sender_name === selectedCharacter,
              'element-left': message.sender_name !== selectedCharacter,
            }"
          >
            <img
              v-for="(image, img_index) in message.photos"
              :key="img_index"
              :src="image.backup_uri"
              class="img-messenger"
              target="_blank"
            />
          </div>
          <div
            v-if="message.audio_files?.length"
            :class="{
              'element-right': message.sender_name === selectedCharacter,
              'element-left': message.sender_name !== selectedCharacter,
            }"
          >
            <audio
              v-for="(audio, audio_index) in message.audio_files"
              :key="audio_index"
              :src="audio.uri"
              class="audio-messenger"
              controls
            ></audio>
          </div>
          <div v-if="message.showTimestamp" class="timestamp">
            {{ formatTimestamp(message.timestamp_ms) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ChatPage",
  data() {
    return {
      messages: [],
      participants: [],
      selectedCharacter: "",
      showCharacterModal: true,
      sortOrder: "asc",
      searchQuery: "",
      searchResults: [],
      showSearchResultsModal: false,
      filteredMessages: [],
      isHeaderActionsOpen: false,
      token: "",
      email: "",
      loading: true,
    };
  },
  mounted() {
    // Request token and authenticate user
    this.requestToken();
  },
  methods: {
    scrollToMessage(message) {
      const messageIndex = this.messages.indexOf(message);
      const messageElement = document.getElementById(`message-${messageIndex}`);
      if (messageElement) {
        messageElement.scrollIntoView({ behavior: "smooth", block: "center" });
        messageElement.classList.add("highlighted");
        setTimeout(() => {
          messageElement.classList.remove("highlighted");
        }, 2000);

        this.showSearchResultsModal = false;
      }
    },
    requestToken() {
      const email = prompt("Enter your email:");
      this.email = email;

      fetch(
        "http://192.168.1.128/remind_yourself/?endpoint=getTokenAuthentification",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: email }),
        }
      )
        .then((response) => response.json())
        .then((data) => {
          if (data.error === 0) {
            this.token = data.results.token;
            this.loadMessages(); // Load messages after token is received
          } else {
            alert(data.message);
          }
        })
        .catch((error) => {
          console.error("Token fetch error", error);
          this.loading = false; // Stop loading if there's an error
        });
    },
    loadMessages() {
      if (!this.token || !this.email) {
        return alert("Please authenticate first!");
      }
      this.loading = true;

      fetch("http://192.168.1.128/remind_yourself/?endpoint=getMessages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: this.token,
          email: this.email,
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          if (data.error === 0) {
            const datas_ = data.results;
            this.messages = Array.isArray(datas_.messages)
              ? datas_.messages
              : [];
            this.participants = data.results.participants || [];
            this.filteredMessages = Array.isArray(this.messages)
              ? this.messages
              : [];
            this.sortMessages();
            this.loading = false;
          } else {
            this.loading = false;
            alert(data.message);
          }
        })
        .catch((error) => {
          this.loading = false;
          console.error("Messages fetch error", error);
        });
    },
    selectCharacter(participant) {
      this.selectedCharacter = participant.name;
      this.showCharacterModal = false;
    },
    sortMessages() {
      this.filteredMessages.sort((a, b) => {
        return this.sortOrder === "asc"
          ? a.timestamp_ms - b.timestamp_ms
          : b.timestamp_ms - a.timestamp_ms;
      });
    },
    filterMessages() {
      this.searchResults = this.messages.filter((message) =>
        message.content.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
      this.showSearchResultsModal = this.searchResults.length > 0;
    },
    closeSearchResultsModal() {
      this.showSearchResultsModal = false;
    },
    toggleTimestamp(index) {
      this.messages[index].showTimestamp = !this.messages[index].showTimestamp;
    },
    formatTimestamp(timestamp) {
      const date = new Date(timestamp);
      return date.toLocaleString();
    },
    decodeUnicode(content) {
      if (typeof content === "string") {
        return content.replace(/\\u[\dA-F]{4}/gi, function (match) {
          return String.fromCharCode(parseInt(match.replace(/\\u/g, ""), 16));
        });
      }
      return content || ""; // Retourner une chaîne vide si `content` est indéfini ou null
    },
    toggleHeaderActions() {
      this.isHeaderActionsOpen = !this.isHeaderActionsOpen;
    },
  },
};
</script>

<style scoped>
.chat-container {
  width: 80%;
  max-height: 80vh;
  margin: 0 auto;
  padding: 20px;
  font-family: "Roboto", sans-serif;
  background-color: #f9f9f9;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.chat-header {
  text-align: center;
  margin-bottom: 20px;
}

.chat-header h2 {
  font-size: 2rem;
  color: #333;
}

.toggle-header-actions {
  background-color: #0078d4;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 10px;
  cursor: pointer;
  margin-bottom: 10px;
}

.toggle-header-actions:hover {
  background-color: #005ea2;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0, 0, 0, 0.5);
}

.modal-content {
  background: rgb(255, 255, 255);
  color: #333;
  padding: 20px;
  border-radius: 10px;
  width: 60%;
  text-align: center;
  max-height: 80%;
  overflow-y: auto;
}

.participant-option {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  cursor: pointer;
}

.message-list {
  max-height: 60vh;
  overflow-y: auto;
  padding: 10px 0;
}

.message-item {
  display: flex;
  flex-direction: column;
  margin: 8px 0;
  cursor: pointer;
}

.message-sent {
  align-self: flex-end;
  text-align: right;
}

.message-received {
  align-self: flex-start;
  text-align: left;
}

.message-sent .message-content {
  background-color: #d84152;
  color: white;
}

.message-received .message-content {
  background-color: #f1f1f1;
}

.sender {
  color: #0078d4;
}

.message-content {
  margin-top: 8px;
  font-size: 1rem;
  color: #555;
  line-height: 1.5;
  word-wrap: break-word;
  display: inline-block; /* Garde la largeur basée sur le contenu */
  padding: 10px; /* Ajoute un padding de 10px autour */
  border-radius: 5px;
  background-color: #f1f1f1;
  max-width: 100%; /* Empêche le dépassement en cas de texte trop long */
}

.timestamp {
  font-size: 0.8rem;
  color: #888;
  margin-top: 5px;
}

/* .waiter {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.8);
  z-index: 1000;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid rgba(255, 255, 255, 0.3);
  border-top: 5px solid #0078d4;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
} */

.features input[type="text"],
.features select,
.features button {
  width: 100%;
  padding: 8px;
  font-size: 1rem;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.features button {
  background-color: #0078d4;
  color: white;
  cursor: pointer;
}

.features button:hover {
  background-color: #005ea2;
}

@media (max-width: 768px) {
  .chat-container {
    width: 100%;
    padding: 0px;
  }

  .message-list {
    max-height: 60vh;
  }

  .toggle-header-actions {
    width: 100%;
    margin-top: 10px;
  }
}
.selectedOne {
  background-color: #32cd32;
  color: #fff;
}

.notSelected {
  background-color: #ccc;
  color: #333;
}
.message-item.highlighted {
  background-color: #ffffcc; /* Couleur de surbrillance */
  transition: background-color 1s ease;
}
.img-messenger {
  display: block;
  max-width: 240px; /* Limite la largeur maximale de l'image */
  max-height: 240px; /* Limite la hauteur maximale de l'image */
  width: auto; /* Maintient le ratio de l'image */
  height: auto; /* Maintient le ratio de l'image */
  margin: 4px 0; /* Espace au-dessus et en dessous de l'image */
  border-radius: 12px; /* Coins arrondis comme Messenger */
  cursor: pointer; /* Indique que l'image est cliquable */
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2); /* Ajoute une ombre subtile */
}
.audio-messenger {
  display: block;
  width: 240px;
  margin: 4px 0;
  outline: none;
  border-radius: 8px;
  background-color: #f1f1f1;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}
.element-right {
  display: flex;
  justify-content: flex-end;
  margin: 8px 0;
}

.element-left {
  display: flex;
  justify-content: flex-start;
  margin: 8px 0;
}
</style>
