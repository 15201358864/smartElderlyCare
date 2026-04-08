<template>
  <div class="room-status-container">
    <div class="page-header">
      <h2>房态全景管理</h2>
    </div>
    
    <el-card class="room-status-card">
      <!-- 楼层选择 -->
      <div class="floor-selector">
        <el-form :inline="true" class="floor-form">
          <el-form-item label="楼层">
            <el-select v-model="selectedFloor" placeholder="请选择楼层" @change="handleFloorChange">
              <el-option v-for="floor in floors" :key="floor.id" :label="floor.name" :value="floor.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="楼栋">
            <el-select v-model="selectedBuilding" placeholder="请选择楼栋" @change="handleBuildingChange">
              <el-option v-for="building in buildings" :key="building.id" :label="building.name" :value="building.id" />
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      
      <!-- 房态图例 -->
      <div class="status-legend">
        <div class="legend-item">
          <div class="status-box available"></div>
          <span>空闲</span>
        </div>
        <div class="legend-item">
          <div class="status-box occupied"></div>
          <span>占用</span>
        </div>
        <div class="legend-item">
          <div class="status-box reserved"></div>
          <span>预订</span>
        </div>
        <div class="legend-item">
          <div class="status-box maintenance"></div>
          <span>维护</span>
        </div>
      </div>
      
      <!-- 房态可视化展示 -->
      <div class="room-grid">
        <div 
          v-for="room in currentRooms" 
          :key="room.id" 
          class="room-card"
          :class="getRoomStatusClass(room.status)"
          @click="handleRoomClick(room)"
        >
          <div class="room-header">
            <span class="room-number">{{ room.number }}</span>
            <span class="room-status">{{ getRoomStatusText(room.status) }}</span>
          </div>
          <div class="room-beds">
            <div 
              v-for="(bed, index) in room.beds" 
              :key="index"
              class="bed-item"
              :class="getBedStatusClass(bed.status)"
              @click.stop="handleBedClick(room, bed, index)"
            >
              <span class="bed-number">{{ bed.number }}</span>
              <span class="bed-info">{{ bed.elderlyName || '空' }}</span>
            </div>
          </div>
        </div>
      </div>
    </el-card>
    
    <!-- 房间详情对话框 -->
    <el-dialog
      v-model="roomDialogVisible"
      :title="selectedRoom ? `房间 ${selectedRoom.number} 详情` : '房间详情'"
      width="500px"
    >
      <div v-if="selectedRoom" class="room-detail">
        <el-form label-width="100px">
          <el-form-item label="房间号">
            <span>{{ selectedRoom.number }}</span>
          </el-form-item>
          <el-form-item label="房间类型">
            <span>{{ selectedRoom.type }}</span>
          </el-form-item>
          <el-form-item label="房间状态">
            <el-tag :type="getRoomStatusType(selectedRoom.status)">{{ getRoomStatusText(selectedRoom.status) }}</el-tag>
          </el-form-item>
          <el-form-item label="床位数量">
            <span>{{ selectedRoom.beds.length }} 张</span>
          </el-form-item>
          <el-form-item label="床位状态">
            <div class="bed-status-list">
              <div 
                v-for="(bed, index) in selectedRoom.beds" 
                :key="index"
                class="bed-status-item"
              >
                <span class="bed-label">床位 {{ bed.number }}:</span>
                <el-tag :type="getBedStatusType(bed.status)">{{ getBedStatusText(bed.status) }}</el-tag>
                <span v-if="bed.elderlyName" class="elderly-name">{{ bed.elderlyName }}</span>
              </div>
            </div>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="roomDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

// 楼栋数据
const buildings = ref([
  { id: 1, name: 'A栋' },
  { id: 2, name: 'B栋' },
  { id: 3, name: 'C栋' }
])

// 楼层数据
const floors = ref([
  { id: 1, name: '1楼' },
  { id: 2, name: '2楼' },
  { id: 3, name: '3楼' },
  { id: 4, name: '4楼' },
  { id: 5, name: '5楼' }
])

// 选中的楼栋和楼层
const selectedBuilding = ref(1)
const selectedFloor = ref(1)

// 房间数据
const roomsData = ref([
  {
    id: 1,
    number: '101',
    type: '单人间',
    status: 'available',
    beds: [
      { number: '1', status: 'available', elderlyName: '' }
    ]
  },
  {
    id: 2,
    number: '102',
    type: '双人间',
    status: 'occupied',
    beds: [
      { number: '1', status: 'occupied', elderlyName: '张爷爷' },
      { number: '2', status: 'occupied', elderlyName: '李奶奶' }
    ]
  },
  {
    id: 3,
    number: '103',
    type: '双人间',
    status: 'reserved',
    beds: [
      { number: '1', status: 'reserved', elderlyName: '' },
      { number: '2', status: 'available', elderlyName: '' }
    ]
  },
  {
    id: 4,
    number: '104',
    type: '单人间',
    status: 'maintenance',
    beds: [
      { number: '1', status: 'maintenance', elderlyName: '' }
    ]
  },
  {
    id: 5,
    number: '105',
    type: '三人间',
    status: 'occupied',
    beds: [
      { number: '1', status: 'occupied', elderlyName: '王爷爷' },
      { number: '2', status: 'occupied', elderlyName: '赵奶奶' },
      { number: '3', status: 'available', elderlyName: '' }
    ]
  },
  {
    id: 6,
    number: '106',
    type: '双人间',
    status: 'available',
    beds: [
      { number: '1', status: 'available', elderlyName: '' },
      { number: '2', status: 'available', elderlyName: '' }
    ]
  }
])

// 当前楼层的房间
const currentRooms = computed(() => {
  // 模拟不同楼层的房间数据
  return roomsData.value
})

// 选中的房间
const selectedRoom = ref<any>(null)
const roomDialogVisible = ref(false)

// 处理楼层变更
const handleFloorChange = (floorId: number) => {
  console.log('切换到楼层:', floorId)
  // 这里可以根据楼层加载不同的房间数据
}

// 处理楼栋变更
const handleBuildingChange = (buildingId: number) => {
  console.log('切换到楼栋:', buildingId)
  // 这里可以根据楼栋加载不同的楼层和房间数据
}

// 处理房间点击
const handleRoomClick = (room: any) => {
  selectedRoom.value = room
  roomDialogVisible.value = true
}

// 处理床位点击
const handleBedClick = (room: any, bed: any, index: number) => {
  ElMessage.info(`点击了房间 ${room.number} 的床位 ${bed.number}`)
}

// 获取房间状态类名
const getRoomStatusClass = (status: string) => {
  return `status-${status}`
}

// 获取床位状态类名
const getBedStatusClass = (status: string) => {
  return `bed-status-${status}`
}

// 获取房间状态文本
const getRoomStatusText = (status: string) => {
  switch (status) {
    case 'available': return '空闲'
    case 'occupied': return '占用'
    case 'reserved': return '预订'
    case 'maintenance': return '维护'
    default: return '未知'
  }
}

// 获取床位状态文本
const getBedStatusText = (status: string) => {
  return getRoomStatusText(status)
}

// 获取房间状态类型
const getRoomStatusType = (status: string) => {
  switch (status) {
    case 'available': return 'success'
    case 'occupied': return 'info'
    case 'reserved': return 'warning'
    case 'maintenance': return 'danger'
    default: return ''
  }
}

// 获取床位状态类型
const getBedStatusType = (status: string) => {
  return getRoomStatusType(status)
}

onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
.room-status-container {
  width: 100%;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.room-status-card {
  margin-bottom: 20px;
}

.floor-selector {
  margin-bottom: 20px;
}

.floor-form {
  display: flex;
  align-items: center;
  gap: 20px;
}

.status-legend {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  padding: 15px;
  background-color: #f5f7fa;
  border-radius: 4px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-box {
  width: 20px;
  height: 20px;
  border-radius: 4px;
}

.status-box.available {
  background-color: #67C23A;
}

.status-box.occupied {
  background-color: #409EFF;
}

.status-box.reserved {
  background-color: #E6A23C;
}

.status-box.maintenance {
  background-color: #F56C6C;
}

.room-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.room-card {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.3s;
}

.room-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.room-card.status-available {
  border-left: 4px solid #67C23A;
}

.room-card.status-occupied {
  border-left: 4px solid #409EFF;
}

.room-card.status-reserved {
  border-left: 4px solid #E6A23C;
}

.room-card.status-maintenance {
  border-left: 4px solid #F56C6C;
}

.room-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.room-number {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.room-status {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  background-color: #f5f7fa;
  color: #606266;
}

.room-beds {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bed-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  transition: all 0.2s;
}

.bed-item:hover {
  background-color: #f5f7fa;
}

.bed-item.bed-status-available {
  border-left: 3px solid #67C23A;
}

.bed-item.bed-status-occupied {
  border-left: 3px solid #409EFF;
}

.bed-item.bed-status-reserved {
  border-left: 3px solid #E6A23C;
}

.bed-item.bed-status-maintenance {
  border-left: 3px solid #F56C6C;
}

.bed-number {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.bed-info {
  font-size: 14px;
  color: #606266;
}

.room-detail {
  padding: 10px 0;
}

.bed-status-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bed-status-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bed-label {
  font-size: 14px;
  color: #606266;
  min-width: 80px;
}

.elderly-name {
  font-size: 14px;
  color: #303133;
  margin-left: 10px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

@media (max-width: 768px) {
  .room-grid {
    grid-template-columns: 1fr;
  }
  
  .status-legend {
    flex-wrap: wrap;
    gap: 15px;
  }
  
  .floor-form {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>