<template>
  <div>
    <div>
      <label for="name">Name</label>
      <input type="text" placeholder="Enter your name" v-model="name" />
    </div>
    <div>
      <label for="contact">Contact</label>
      <textarea type="text" placeholder="Enter your contact" v-model="contact" ></textarea>
    </div>
    <div>
        <label for="category">Category</label>
        <select v-model="category">
            <option value="">Select a category</option>
            <option value="tech">Technology</option>
            <option value="sports">Sports</option>
        </select>
    </div>
    <div>
        <label for="isChecked">
            <input type="checkbox" id="isChecked" v-model="isChecked" />
            I agree to the terms and conditions
        </label>
    </div>
    <div>
        <button @click="HandleSubmit">Submit</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
const contact = ref('')
const category = ref('')
const isChecked = ref(false)

const HandleSubmit = () => {
    console.log(name.value, contact.value, category.value, isChecked.value)
}


</script>

<style lang="scss" scoped></style>
