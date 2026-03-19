<template>
    <div>
        <h1>Data Binding</h1>
        <!-- truyền dữ liệu văn bản -->
        <p>{{ message }}</p>
        <!-- truyền dữ liệu vào thuộc tính -->
        <a :href="link" target="_blank">Vue</a>
        <!-- truyền hàm vào sự kiện -->
        <button @click="updateMessage()">Update Message</button>

        <!-- two-way data binding -->
        <p>inputName: {{ inputName }}</p>
        <input v-model="inputName" placeholder="Enter your name"/>

        <p v-if="isLogin" >Bạn dang đăng nhập</p>
        <p v-else >Bạn chưa đăng nhập</p>


    </div>
</template>
<script setup>
import { ref } from 'vue';

const isLogin = ref(true);

const message = ref('Hello, Vue 3!');
const link = ref('https://vuejs.org/');

const updateMessage = () => {
    message.value = 'Hello, Vue 3! Updated!';
};

const inputName = ref('')
</script>

<style lang="scss" scoped>

</style>