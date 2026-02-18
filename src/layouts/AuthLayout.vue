<template>
    <input type="text" v-model="tugasBaru">
    <button @click="tambah()">Tambah</button>
    <button @click="status = 'semua'">Semua</button>
    <button @click="status = 'selesai'">Selesai</button>
    <button @click="status = 'belumSelesai'">Tidak Selesai</button>

    <div v-for="t in filterTugas" :key="t.id" style="display: block;">
        <input type="checkbox" v-model="t.selesai">
        <span v-if="!t.edit" @click="allInOne(t, t.id)">{{ t.nama }}</span>
        <input v-if="t.edit" :ref="(el) => (inputFokus[t.id] = el)" type="text" @keyup.esc="t.nama = t.backup, t.edit = false" @keyup.enter="t.edit = false" v-model="t.nama">
    </div>
</template>

<script setup>
import { computed, onMounted, ref, watch, nextTick } from 'vue'

let inputFokus = ref([])
let status = ref('semua')
let tugasBaru = ref("")
let tugas = ref([])
let filterTugas = computed(() => {
    if (status.value === 'semua') {
        return tugas.value
    } else if (status.value === 'selesai') {
        return tugas.value.filter(item => item.selesai)
    } else if (status.value === 'belumSelesai') {
        return tugas.value.filter(item => !item.selesai)
    }
})
let allInOne = async (t, i) => {
    t.backup = t.nama
    t.edit = true
    await nextTick()
    inputFokus.value[i].focus()
}

function tambah() {
    if (tugasBaru.value.trim() === "") return
    tugas.value.push({
        id: Date.now(),
        nama: tugasBaru.value,
        selesai: false,
        edit: false,
        backup: tugasBaru.value
    })
    tugasBaru.value = ""
}

watch(tugas, (newVal) => {
    localStorage.setItem("tugas", JSON.stringify(newVal))
}, {deep: true})

onMounted(() => {
    let data = localStorage.getItem("tugas")
    if (data) {
        tugas.value = JSON.parse(data)
    }
})
</script>