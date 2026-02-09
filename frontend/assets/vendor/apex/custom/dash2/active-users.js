var options = {
  chart: {
    type: 'donut',
    height: 180,
    sparkline: {
      enabled: true
    },
  },
  series: [900, 600, 400],
  labels: ['Desktop', 'Mobile', 'Tablet'],
  colors: ["#38bdf8", "#4ade80", "#fbbf24"],
  stroke: {
    width: 2,
    colors: ['#1e293b']
  },
  dataLabels: {
    enabled: true,
    dropShadow: {
      enabled: true,
      top: 1,
      left: 1,
      blur: 2,
      color: '#000',
      opacity: 0.2
    },
    style: {
      fontSize: '12px',
      fontWeight: 'bold',
      colors: ['#1e293b']
    },
    formatter: function (val, opts) {
      return opts.w.config.series[opts.seriesIndex];
    }
  },
  legend: {
    show: false
  },
  tooltip: {
    theme: "dark",
    y: {
      formatter: function (val) {
        return val + ' Sessions';
      }
    }
  },
  plotOptions: {
    pie: {
      donut: {
        size: '70%',
        labels: {
          show: true,
          name: {
            show: true,
            fontSize: '12px',
            color: '#cbd5e1'
          },
          value: {
            show: true,
            fontSize: '14px',
            fontWeight: 600,
            color: '#f1f5f9',
            offsetY: 6
          },
          total: {
            show: true,
            label: 'Total',
            fontSize: '13px',
            fontWeight: 500,
            color: '#e2e8f0',
            formatter: function (w) {
              return w.globals.seriesTotals.reduce((a, b) => a + b, 0)
            }
          }
        }
      }
    }
  },
  responsive: [{
    breakpoint: 480,
    options: {
      chart: {
        height: 160
      }
    }
  }]
};

var chart = new ApexCharts(document.querySelector("#device-sessions"), options);
chart.render();
