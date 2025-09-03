<template>
  <h1>Phan Thanh Tâm</h1>
    <div>
        <h1>{{ message }}</h1>
        <h1>{{ number + 5 }}</h1>
        <h1>{{ sayHi() }}</h1>
    </div>
</template>

<script>
export default {
    data(){
        return{
            message:'xin chào VueJs',
            number: 10
        }
    },
    methods:{
        sayHi(){
            return 'Đây là một phương thức'
        }
    }
}
</script>

<style>

</style>