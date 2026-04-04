<template>
  <div>
    <p>Event Binding</p>
    <!--  inline handler -->
    <button @click="count++">Click me</button>
    <button @click="handleClick(3)">Click me</button>

    <p>Count: {{ count }}</p>

    <!-- event modifiers -->
    <form action="">
        <button type="submit" @click.prevent="handleSubmit">Submit</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const count = ref(0)
// method handler
const handleClick = (data) => {
  count.value+=data;
}

const handleSubmit = () => {
}
</script>

<style lang="scss" scoped></style>
