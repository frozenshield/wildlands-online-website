<script setup>
import SiteNav from './components/SiteNav.vue'
import HeroSummon from './components/HeroSummon.vue'
import NewsBoard from './components/NewsBoard.vue'
import FeatureMenu from './components/FeatureMenu.vue'
import ClassPicker from './components/ClassPicker.vue'
import PetPacks from './components/PetPacks.vue'
import MountStable from './components/MountStable.vue'
import GiantBook from './components/GiantBook.vue'
import WorldMap from './components/WorldMap.vue'
import MediaWall from './components/MediaWall.vue'
import RoadMap from './components/RoadMap.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>
<template>
  <SiteNav />
  <main>
    <HeroSummon id="home" />
    <NewsBoard id="news" />
    <FeatureMenu id="features" />
    <ClassPicker id="classes" />
    <PetPacks id="pets" />
    <MountStable id="mounts" />
    <GiantBook id="giants" />
    <WorldMap id="world" />
    <MediaWall id="media" />
    <RoadMap id="roadmap" />
  </main>
  <SiteFooter />
</template>
