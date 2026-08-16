document.addEventListener('DOMContentLoaded', () => {
    const refreshBtn = document.getElementById('refreshBtn');
    const cpuProgress = document.getElementById('cpuProgress');
    const cpuMetric = document.getElementById('cpuMetric');
    const connectionsMetric = document.getElementById('connectionsMetric');
    const bars = document.querySelectorAll('.bar');

    const formatNumber = (num) => {
        return new Intl.NumberFormat('en-US').format(num);
    };

    const updateDashboard = () => {
        refreshBtn.classList.add('loading');
        
        setTimeout(() => {
            const newCpu = Math.floor(Math.random() * 85) + 10;
            cpuProgress.style.width = `${newCpu}%`;
            
            animateValue(cpuMetric, parseInt(cpuMetric.innerText), newCpu, 500, "%");

            const newConnections = Math.floor(Math.random() * 1200) + 800;
            const currentConnections = parseInt(connectionsMetric.innerText.replace(/,/g, ''));
            animateValue(connectionsMetric, currentConnections, newConnections, 800, "");

            bars.forEach(bar => {
                const newHeight = Math.floor(Math.random() * 80) + 20;
                bar.style.height = `${newHeight}%`;
            });

            refreshBtn.classList.remove('loading');
        }, 800);
    };

    function animateValue(obj, start, end, duration, suffix) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * (end - start) + start);
            
            obj.innerHTML = suffix === "" ? formatNumber(current) : current + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    refreshBtn.addEventListener('click', updateDashboard);

    bars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.height = `${Math.floor(Math.random() * 80) + 20}%`;
        }, index * 100);
    });
});