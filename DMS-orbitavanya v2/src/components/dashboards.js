class DashboardManager {
    constructor() {
        this.user = window.authService.getCurrentUser();
        this.init();
    }

    init() {
        this.renderDashboard();
        this.loadDashboardData();
        this.bindEvents();
    }

    renderDashboard() {
        const container = document.getElementById('dashboard-content');
        if (!container) return;

        switch (this.user.role) {
            case 'admin':
                this.renderAdminDashboard(container);
                break;
            case 'operator':
                this.renderOperatorDashboard(container);
                break;
            case 'scanner':
                this.renderScannerDashboard(container);
                break;
            case 'viewer':
                this.renderViewerDashboard(container);
                break;
            default:
                this.renderDefaultDashboard(container);
        }
    }

    renderAdminDashboard(container) {
        container.innerHTML = `
            <!-- Admin KPI Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-blue-100 text-blue-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="totalFiles">Total Files</p>
                            <p class="text-2xl font-bold text-gray-900" id="admin-total-files">0</p>
                        </div>
                    </div>
                    <div class="mt-4">
                        <div class="flex items-center text-sm text-green-600">
                            <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            <span>+12% from last month</span>
                        </div>
                    </div>
                </div>

                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-green-100 text-green-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="scannedToday">Scanned Today</p>
                            <p class="text-2xl font-bold text-gray-900" id="admin-scanned-today">0</p>
                        </div>
                    </div>
                    <div class="mt-4">
                        <div class="flex items-center text-sm text-green-600">
                            <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            <span>Active scanning</span>
                        </div>
                    </div>
                </div>

                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-yellow-100 text-yellow-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="pendingOCR">Pending OCR</p>
                            <p class="text-2xl font-bold text-gray-900" id="admin-pending-ocr">0</p>
                        </div>
                    </div>
                    <div class="mt-4">
                        <div class="flex items-center text-sm text-yellow-600">
                            <div class="w-2 h-2 bg-yellow-400 rounded-full mr-2 pulse-animation"></div>
                            <span>Processing queue</span>
                        </div>
                    </div>
                </div>

                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-red-100 text-red-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="ocrErrors">OCR Errors</p>
                            <p class="text-2xl font-bold text-gray-900" id="admin-ocr-errors">0</p>
                        </div>
                    </div>
                    <div class="mt-4">
                        <div class="flex items-center text-sm text-red-600">
                            <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            <span>Requires attention</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Department Statistics -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div class="settings-container p-6">
                    <h3 class="text-lg font-semibold text-gray-900 mb-4">Documents by Department</h3>
                    <div id="department-chart" style="height: 300px;"></div>
                </div>

                <div class="settings-container p-6">
                    <h3 class="text-lg font-semibold text-gray-900 mb-4">User Activity</h3>
                    <div id="user-activity-chart" style="height: 300px;"></div>
                </div>
            </div>

            <!-- System Health -->
            <div class="settings-container p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="text-center">
                        <div class="text-2xl font-bold text-green-600">Online</div>
                        <div class="text-sm text-gray-600">OCR Engine</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-blue-600">98.5%</div>
                        <div class="text-sm text-gray-600">Storage Used</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-purple-600">24/7</div>
                        <div class="text-sm text-gray-600">System Uptime</div>
                    </div>
                </div>
            </div>
        `;
    }

    renderOperatorDashboard(container) {
        container.innerHTML = `
            <!-- Operator KPI Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-blue-100 text-blue-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="totalFiles">Total Files</p>
                            <p class="text-2xl font-bold text-gray-900" id="operator-total-files">0</p>
                        </div>
                    </div>
                </div>

                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-green-100 text-green-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="scannedToday">Scanned Today</p>
                            <p class="text-2xl font-bold text-gray-900" id="operator-scanned-today">0</p>
                        </div>
                    </div>
                </div>

                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-yellow-100 text-yellow-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="pendingOCR">Pending OCR</p>
                            <p class="text-2xl font-bold text-gray-900" id="operator-pending-ocr">0</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recent Tasks -->
            <div class="settings-container p-6 mb-8">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Your Recent Tasks</h3>
                <div id="recent-tasks" class="space-y-4">
                    <!-- Tasks will be loaded here -->
                </div>
            </div>

            <!-- Department Performance -->
            <div class="settings-container p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Department Performance</h3>
                <div id="department-performance-chart" style="height: 300px;"></div>
            </div>
        `;
    }

    renderScannerDashboard(container) {
        container.innerHTML = `
            <!-- Scanner KPI Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-blue-100 text-blue-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600">Ready to Scan</p>
                            <p class="text-2xl font-bold text-gray-900" id="scanner-ready-count">0</p>
                        </div>
                    </div>
                </div>

                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-green-100 text-green-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600">Completed Today</p>
                            <p class="text-2xl font-bold text-gray-900" id="scanner-completed-today">0</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Scanning Queue -->
            <div class="settings-container p-6 mb-8">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Your Scanning Queue</h3>
                <div id="scanning-queue" class="space-y-4">
                    <!-- Queue items will be loaded here -->
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="settings-container p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onclick="window.location.href='/scan-queue.html'" class="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg text-left">
                        <div class="flex items-center">
                            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                            </svg>
                            <div>
                                <div class="font-semibold">Upload Documents</div>
                                <div class="text-sm opacity-90">Start scanning process</div>
                            </div>
                        </div>
                    </button>
                    <button onclick="window.location.href='/ocr-status.html'" class="bg-green-600 hover:bg-green-700 text-white p-4 rounded-lg text-left">
                        <div class="flex items-center">
                            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            <div>
                                <div class="font-semibold">OCR Status</div>
                                <div class="text-sm opacity-90">Check processing status</div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        `;
    }

    renderViewerDashboard(container) {
        container.innerHTML = `
            <!-- Viewer KPI Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-blue-100 text-blue-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600" data-translate="totalFiles">Total Files</p>
                            <p class="text-2xl font-bold text-gray-900" id="viewer-total-files">0</p>
                        </div>
                    </div>
                </div>

                <div class="kpi-card p-6">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-green-100 text-green-600">
                            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                        </div>
                        <div class="ml-4 flex-1">
                            <p class="text-sm font-medium text-gray-600">Recently Viewed</p>
                            <p class="text-2xl font-bold text-gray-900" id="viewer-recent-count">0</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Search -->
            <div class="settings-container p-6 mb-8">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Search</h3>
                <div class="flex space-x-4">
                    <input type="text" id="quick-search" placeholder="Search documents..." class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                    <button onclick="performQuickSearch()" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium">
                        Search
                    </button>
                </div>
            </div>

            <!-- Recent Documents -->
            <div class="settings-container p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Documents</h3>
                <div id="recent-documents" class="space-y-4">
                    <!-- Recent documents will be loaded here -->
                </div>
            </div>
        `;
    }

    renderDefaultDashboard(container) {
        container.innerHTML = `
            <div class="text-center py-12">
                <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <h4 class="text-lg font-medium text-gray-900 mb-2">Dashboard Loading</h4>
                <p class="text-gray-600">Please wait while we load your personalized dashboard...</p>
            </div>
        `;
    }

    loadDashboardData() {
        const stats = window.storageService.getStats();
        
        // Update KPI cards based on role
        switch (this.user.role) {
            case 'admin':
                document.getElementById('admin-total-files').textContent = stats.total.toLocaleString();
                document.getElementById('admin-scanned-today').textContent = stats.scannedToday.toLocaleString();
                document.getElementById('admin-pending-ocr').textContent = stats.pending.toLocaleString();
                document.getElementById('admin-ocr-errors').textContent = stats.ocrErrors.toLocaleString();
                this.initAdminCharts();
                break;
            case 'operator':
                document.getElementById('operator-total-files').textContent = stats.total.toLocaleString();
                document.getElementById('operator-scanned-today').textContent = stats.scannedToday.toLocaleString();
                document.getElementById('operator-pending-ocr').textContent = stats.pending.toLocaleString();
                this.loadOperatorTasks();
                this.initOperatorCharts();
                break;
            case 'scanner':
                document.getElementById('scanner-ready-count').textContent = stats.pending.toLocaleString();
                document.getElementById('scanner-completed-today').textContent = stats.scannedToday.toLocaleString();
                this.loadScannerQueue();
                break;
            case 'viewer':
                document.getElementById('viewer-total-files').textContent = stats.total.toLocaleString();
                document.getElementById('viewer-recent-count').textContent = '12';
                this.loadRecentDocuments();
                break;
        }
    }

    initAdminCharts() {
        // Department chart
        const deptChart = echarts.init(document.getElementById('department-chart'));
        const deptData = [
            { name: 'Revenue', value: 45 },
            { name: 'Forest', value: 23 },
            { name: 'Panchayat', value: 18 },
            { name: 'Irrigation', value: 14 },
            { name: 'PWD', value: 12 }
        ];

        deptChart.setOption({
            tooltip: { trigger: 'item' },
            series: [{
                type: 'pie',
                radius: '70%',
                data: deptData,
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                }
            }]
        });

        // User activity chart
        const activityChart = echarts.init(document.getElementById('user-activity-chart'));
        const dates = [];
        const uploads = [];
        const views = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
            uploads.push(Math.floor(Math.random() * 20) + 10);
            views.push(Math.floor(Math.random() * 50) + 30);
        }

        activityChart.setOption({
            tooltip: { trigger: 'axis' },
            legend: { data: ['Uploads', 'Views'] },
            xAxis: { type: 'category', data: dates },
            yAxis: { type: 'value' },
            series: [
                { name: 'Uploads', type: 'line', data: uploads, smooth: true },
                { name: 'Views', type: 'line', data: views, smooth: true }
            ]
        });
    }

    initOperatorCharts() {
        const chart = echarts.init(document.getElementById('department-performance-chart'));
        
        chart.setOption({
            tooltip: { trigger: 'axis' },
            xAxis: {
                type: 'category',
                data: ['Revenue', 'Forest', 'Panchayat', 'Irrigation', 'PWD', 'Health', 'Education']
            },
            yAxis: { type: 'value' },
            series: [{
                name: 'Documents Processed',
                type: 'bar',
                data: [45, 23, 18, 14, 12, 8, 6],
                itemStyle: {
                    color: '#3b82f6'
                }
            }]
        });
    }

    loadOperatorTasks() {
        const container = document.getElementById('recent-tasks');
        const tasks = [
            { title: 'Review Land Registry Document', status: 'pending', priority: 'high' },
            { title: 'Process Survey Map', status: 'in-progress', priority: 'medium' },
            { title: 'Verify Title Deed', status: 'completed', priority: 'low' }
        ];

        container.innerHTML = tasks.map(task => `
            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div class="flex items-center space-x-3">
                    <div class="w-2 h-2 rounded-full ${task.priority === 'high' ? 'bg-red-500' : task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}"></div>
                    <div>
                        <h4 class="font-medium text-gray-900">${task.title}</h4>
                        <p class="text-sm text-gray-600">Status: ${task.status}</p>
                    </div>
                </div>
                <button class="text-blue-600 hover:text-blue-800 text-sm font-medium">View</button>
            </div>
        `).join('');
    }

    loadScannerQueue() {
        const container = document.getElementById('scanning-queue');
        const queue = [
            { document: 'Land_Registry_2024_001.pdf', pages: 12, status: 'ready' },
            { document: 'Survey_Map_2024_002.pdf', pages: 8, status: 'ready' },
            { document: 'Title_Deed_2024_003.pdf', pages: 15, status: 'ready' }
        ];

        container.innerHTML = queue.map(item => `
            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                    <h4 class="font-medium text-gray-900">${item.document}</h4>
                    <p class="text-sm text-gray-600">${item.pages} pages</p>
                </div>
                <span class="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Ready
                </span>
            </div>
        `).join('');
    }

    loadRecentDocuments() {
        const container = document.getElementById('recent-documents');
        const documents = [
            { name: 'Land Registry Document', type: 'Legal', date: '2024-01-15' },
            { name: 'Survey Map', type: 'Technical', date: '2024-01-14' },
            { name: 'Title Deed', type: 'Legal', date: '2024-01-13' }
        ];

        container.innerHTML = documents.map(doc => `
            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                    <h4 class="font-medium text-gray-900">${doc.name}</h4>
                    <p class="text-sm text-gray-600">${doc.type} • ${doc.date}</p>
                </div>
                <button class="text-blue-600 hover:text-blue-800 text-sm font-medium">View</button>
            </div>
        `).join('');
    }

    bindEvents() {
        // Add any dashboard-specific event listeners here
    }
}

// Initialize dashboard manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (window.authService.isAuthenticated()) {
        new DashboardManager();
    }
});