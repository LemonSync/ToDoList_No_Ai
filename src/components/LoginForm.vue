<template>
    <input type="text" v-model="tugasBaru">
    <button @click="tambah()">Tambah</button>

    <div v-for="t in tugas">
        <input type="checkbox" v-model="t.selesai">
        <span :class="{ selesai: t.selesai }">{{ t.teks }}</span>
    </div>
</template>

<script setup>
import { ref } from 'vue'

let tugasBaru = ref("")
let tugas = ref([{
    id: 0,
    teks: "",
    selesai: false
}])

function tambah() {
    tugas.value.push({
        id: Date.now(),
        teks: tugasBaru.value,
        selesai: false
    })
}
</script>

<style>
.selesai {
    text-decoration: line-through;
}
</style>