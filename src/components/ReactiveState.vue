<script setup>
import { reactive, ref } from 'vue';

const count = ref(0);
// Muốn thay đổi hoặc lấy ra giá trị của count thì phải dùng count.value,
// vì count là một object có thuộc tính value để lưu trữ giá trị thực sự của count
// const count = {
//   value: 0,
// }
const handleCount = () => {
  count.value++;
  console.log(count.value);
};

// reactive
// chỉ dùng được với object, array.
// Khi sử dụng reactive, chúng ta không cần phải sử dụng .value để truy cập
// hoặc thay đổi giá trị của state, vì reactive sẽ tự động theo dõi và phản ứng với các thay đổi trong đối tượng state.
const state = reactive({
  salary: 0,
});
const handleSalary = () => {
  state.salary += 1000;
  console.log(state.salary);
};

</script>

<template>
  <h1>You did it!</h1>
  <!-- Ref -->
  <!-- Không cần count.value -->
  <p>Count: {{ count }}</p>
  <button @click="handleCount">Click me!</button>
  <!-- Reactive -->
  <p>Salary:{{ state.salary }}</p>
  <button @click="handleSalary">Click me!</button>


</template>

<style scoped></style>
