<template>
  <div>
    <p>Welcome to the Edit Product Page</p>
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
      <button type="submit">Update Product</button>
    </form>
  </div>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const id = route.params.id;
const router = useRouter()

const product = ref({
    name: '',
    price: 0,
    description: '',
    quantity: 0,
})


const fetchProductById = async () => {
  const { data } = await axios.get(`http://localhost:3000/products/${id}`)
  product.value = data
}
onMounted(() => {
  fetchProductById(id)
})

const handleSubmit = async () => {
  await axios.put(`http://localhost:3000/products/${id}`, product.value);
  router.push('/product')
}

</script>

<style lang="scss" scoped></style>
