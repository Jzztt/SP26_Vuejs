<template>
  <div>
    <h1>Conditional Rendering</h1>
    <p v-if="age >= 18">Bạn là người trưởng thành.</p>
    <p v-else-if="age >= 13">Bạn là thiếu niên.</p>
    <p v-else>Bạn là trẻ em.</p>
    <p v-show="age >= 18">Bạn là người trưởng thành.</p>
    <!--  v-for -->
    <ul>
      <li v-for="food in foods" :key="food">
        {{ food }}
      </li>
    </ul>
    <!--  v-for with index -->
    <ul>
      <li v-for="(food, index) in foods" :key="food">{{ index }}-{{ food }}</li>
    </ul>
    <!--  v-for -->
    <ul>
      <li v-for="student in students" :key="student.id">
        {{ student.id }} - {{ student.name }} - {{ student.age }}
      </li>
    </ul>
    <!-- destructuring -->
    <ul>
      <li v-for="{ id, name, age } in students" :key="id">{{ id }} - {{ name }} - {{ age }}</li>
    </ul>



    <ul>
        <li v-for="(value, key) in person" :key="value">
            {{key }} - {{ value }}
        </li>
    </ul>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
const age = ref(10)

const foods = reactive(['Pizza', 'Burger', 'Sushi'])
const students = reactive([
  {
    id: 1,
    name: 'Alice',
    age: 20,
  },
  {
    id: 2,
    name: 'Bob',
    age: 17,
  },
  {
    id: 3,
    name: 'Charlie',
    age: 12,
  },
])


const person = reactive({
  name: 'John',
  age: 30,
  city: 'New York',
})
</script>

<style lang="scss" scoped></style>
