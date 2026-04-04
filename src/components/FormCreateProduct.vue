<template>
  <div>
    <p>Create New Product</p>
    <form @submit.prevent="handleSubmit" action="">
      <div>
        <label for="name">Name:</label>
        <input type="text" id="name" v-model="product.name" />
      </div>
      <div>
        <label for="price">Price:</label>
        <input type="number" id="price" v-model="product.price" />
      </div>
      <div>
        <label for="description">Description:</label>
        <textarea id="description" v-model="product.description"></textarea>
      </div>
      <div>
        <label for="quantity">Quantity:</label>
        <input type="number" id="quantity" v-model="product.quantity" />
      </div>
      <button type="submit">Create Product</button>
    </form>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const product = ref({
  name: '',
  price: 0,
  description: '',
  quantity: 0,
})

const handleSubmit = async () => {
  await axios.post('http://localhost:3000/products', product.value)
  router.push('/product')
}
</script>

<style lang="scss" scoped></style>
