import { CanonicalChartSchema } from '../types/canonical-schema';

/**
 * Complete collection of all 154+ D3 chart types with default data
 * Each chart has realistic sample data and proper canonical schema structure
 */

// Generate sample data functions
const generateTimeSeriesData = (count: number = 50, startDate: Date = new Date(2020, 0, 1)) => {
  return Array.from({ length: count }, (_, i) => ({
    date: new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000),
    value: Math.random() * 100 + Math.sin(i * 0.1) * 20 + 50,
    category: `Series ${Math.floor(i / 10) + 1}`
  }));
};

const generateCategoricalData = (categories: string[], valueRange: [number, number] = [10, 100]) => {
  return categories.map(category => ({
    category,
    value: Math.random() * (valueRange[1] - valueRange[0]) + valueRange[0],
    count: Math.floor(Math.random() * 1000) + 100
  }));
};

const generateScatterData = (count: number = 100) => {
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100 + Math.sin(i * 0.1) * 10,
    size: Math.random() * 20 + 5,
    category: `Group ${Math.floor(Math.random() * 5) + 1}`,
    id: `point-${i}`
  }));
};

const generateNetworkData = (nodeCount: number = 20, linkDensity: number = 0.3) => {
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    id: `node-${i}`,
    group: Math.floor(i / 5) + 1,
    size: Math.random() * 10 + 5,
    name: `Node ${i}`
  }));
  
  const links = [];
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      if (Math.random() < linkDensity) {
        links.push({
          source: `node-${i}`,
          target: `node-${j}`,
          value: Math.random() * 10 + 1,
          weight: Math.random()
        });
      }
    }
  }
  
  return { nodes, links };
};

const generateHierarchicalData = (depth: number = 3, branching: number = 3) => {
  const createNode = (name: string, level: number): any => {
    if (level >= depth) {
      return { name, value: Math.floor(Math.random() * 1000) + 100 };
    }
    
    return {
      name,
      children: Array.from({ length: branching }, (_, i) => 
        createNode(`${name}.${i}`, level + 1)
      )
    };
  };
  
  return createNode('root', 0);
};

const generateGeographicData = () => {
  const states = ['California', 'Texas', 'Florida', 'New York', 'Pennsylvania', 'Illinois', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'];
  return states.map(state => ({
    state,
    value: Math.random() * 1000000 + 500000,
    density: Math.random() * 500 + 50,
    growth: (Math.random() - 0.5) * 0.1
  }));
};

const generateStockData = (symbols: string[] = ['AAPL', 'GOOGL', 'MSFT'], days: number = 100) => {
  const data: any[] = [];
  symbols.forEach(symbol => {
    let price = 100 + Math.random() * 200;
    for (let i = 0; i < days; i++) {
      price += (Math.random() - 0.5) * 10;
      data.push({
        symbol,
        date: new Date(2023, 0, i + 1),
        price: Math.max(10, price),
        volume: Math.floor(Math.random() * 1000000) + 100000
      });
    }
  });
  return data;
};

// All 154+ chart schemas with default data
export const completeChartSchemas: Record<string, CanonicalChartSchema> = {
  // === BASIC CHARTS ===
  barChart: {
    id: 'bar-chart',
    title: 'Bar Chart',
    data: {
      source: {
        type: 'inline',
        data: generateCategoricalData(['A', 'B', 'C', 'D', 'E', 'F'])
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 750], params: { padding: 0.1 } },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'max', transform: values => [0, Math.max(...values)] }, range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'category', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          color: { field: 'category', scale: 'color' }
        }
      }
    ]
  },

  horizontalBarChart: {
    id: 'horizontal-bar-chart',
    title: 'Horizontal Bar Chart',
    data: {
      source: {
        type: 'inline',
        data: generateCategoricalData(['Product A', 'Product B', 'Product C', 'Product D', 'Product E'])
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'max', transform: values => [0, Math.max(...values)] }, range: [50, 750], nice: true },
      y: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 350], params: { padding: 0.1 } },
      color: { type: 'ordinal', scheme: 'Set3' }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { value: 50 },
          y: { field: 'category', scale: 'y' },
          width: { field: 'value', scale: 'x' },
          height: { value: 30 },
          color: { field: 'category', scale: 'color' }
        }
      }
    ]
  },

  stackedBarChart: {
    id: 'stacked-bar-chart',
    title: 'Stacked Bar Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { category: 'A', series1: 20, series2: 30, series3: 15 },
          { category: 'B', series1: 35, series2: 25, series3: 20 },
          { category: 'C', series1: 15, series2: 40, series3: 25 },
          { category: 'D', series1: 30, series2: 20, series3: 30 }
        ]
      },
      transforms: [
        { type: 'stack', params: { keys: ['series1', 'series2', 'series3'] } }
      ],
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'series', type: 'nominal', accessor: 'series' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 750], params: { padding: 0.1 } },
      y: { type: 'linear', range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'stacks',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'category', scale: 'x' },
          y: { field: 'y1', scale: 'y' },
          height: { field: 'y0', transform: [{ type: 'offset', params: { offset: 'y1', operation: 'subtract' } }] },
          color: { field: 'series', scale: 'color' }
        }
      }
    ]
  },

  groupedBarChart: {
    id: 'grouped-bar-chart',
    title: 'Grouped Bar Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { category: 'Q1', series: 'Product A', value: 20 },
          { category: 'Q1', series: 'Product B', value: 30 },
          { category: 'Q2', series: 'Product A', value: 35 },
          { category: 'Q2', series: 'Product B', value: 25 },
          { category: 'Q3', series: 'Product A', value: 15 },
          { category: 'Q3', series: 'Product B', value: 40 },
          { category: 'Q4', series: 'Product A', value: 30 },
          { category: 'Q4', series: 'Product B', value: 20 }
        ]
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'series', type: 'nominal', accessor: 'series' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 750], params: { padding: 0.1 } },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'max', transform: values => [0, Math.max(...values)] }, range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Set2' }
    },
    layers: [
      {
        id: 'groups',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'category', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          color: { field: 'series', scale: 'color' }
        }
      }
    ]
  },

  divergingBarChart: {
    id: 'diverging-bar-chart',
    title: 'Diverging Bar Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { category: 'Item A', value: 15 },
          { category: 'Item B', value: -25 },
          { category: 'Item C', value: 35 },
          { category: 'Item D', value: -10 },
          { category: 'Item E', value: 20 },
          { category: 'Item F', value: -30 }
        ]
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [50, 750] },
      y: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 350], params: { padding: 0.1 } },
      color: { type: 'threshold', domain: [0], range: ['#d73027', '#1a9850'] }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { value: 400 },
          y: { field: 'category', scale: 'y' },
          width: { field: 'value', scale: 'x' },
          color: { field: 'value', scale: 'color' }
        }
      }
    ]
  },

  // === LINE CHARTS ===
  lineChart: {
    id: 'line-chart',
    title: 'Line Chart',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(50)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line', curve: 'curveMonotoneX' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  multiLineChart: {
    id: 'multi-line-chart',
    title: 'Multi-Line Chart',
    data: {
      source: {
        type: 'inline',
        data: generateStockData(['AAPL', 'GOOGL', 'MSFT', 'AMZN'], 60)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'price', type: 'quantitative', accessor: 'price' },
        { name: 'symbol', type: 'nominal', accessor: 'symbol' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'price', method: 'extent' }, range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'lines',
        mark: { type: 'line', generator: { type: 'line', curve: 'curveMonotoneX' }, groupBy: ['symbol'] },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'price', scale: 'y' },
          stroke: { field: 'symbol', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  areaChart: {
    id: 'area-chart',
    title: 'Area Chart',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(50)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'max', transform: values => [0, Math.max(...values)] }, range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'area',
        mark: { type: 'area', generator: { type: 'area', curve: 'curveMonotoneX' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          fill: { value: 'steelblue' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  stackedAreaChart: {
    id: 'stacked-area-chart',
    title: 'Stacked Area Chart',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 30 }, (_, i) => ({
          date: new Date(2020, 0, i + 1),
          series1: Math.random() * 50 + 20,
          series2: Math.random() * 40 + 15,
          series3: Math.random() * 30 + 10
        }))
      },
      transforms: [
        { type: 'stack', params: { keys: ['series1', 'series2', 'series3'] } }
      ],
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'series', type: 'nominal', accessor: 'series' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'areas',
        mark: { type: 'area', generator: { type: 'area', curve: 'curveMonotoneX' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y0: { field: 'y0', scale: 'y' },
          y1: { field: 'y1', scale: 'y' },
          fill: { field: 'series', scale: 'color' }
        }
      }
    ]
  },

  streamgraph: {
    id: 'streamgraph',
    title: 'Streamgraph',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 50 }, (_, i) => ({
          date: new Date(2020, 0, i + 1),
          music: Math.random() * 30 + 10,
          movies: Math.random() * 25 + 15,
          books: Math.random() * 20 + 5,
          games: Math.random() * 35 + 20
        }))
      },
      transforms: [
        { type: 'stack', params: { keys: ['music', 'movies', 'books', 'games'], offset: 'wiggle' } }
      ],
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'streams',
        mark: { type: 'area', generator: { type: 'area', curve: 'curveBasis' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y0: { field: 'y0', scale: 'y' },
          y1: { field: 'y1', scale: 'y' },
          fill: { field: 'category', scale: 'color' }
        }
      }
    ]
  },

  // === SCATTER PLOTS ===
  scatterPlot: {
    id: 'scatter-plot',
    title: 'Scatter Plot',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(100)
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'x', method: 'extent' }, range: [50, 550], nice: true },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'y', method: 'extent' }, range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          color: { field: 'category', scale: 'color' },
          size: { value: 4 }
        }
      }
    ]
  },

  bubbleChart: {
    id: 'bubble-chart',
    title: 'Bubble Chart',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(50).map(d => ({ ...d, size: Math.random() * 50 + 10 }))
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'size', type: 'quantitative', accessor: 'size' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'x', method: 'extent' }, range: [50, 550], nice: true },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'y', method: 'extent' }, range: [350, 50], nice: true },
      size: { type: 'sqrt', domainFrom: { data: 'main', field: 'size', method: 'extent' }, range: [3, 20] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'bubbles',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          size: { field: 'size', scale: 'size' },
          color: { field: 'category', scale: 'color' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  dotPlot: {
    id: 'dot-plot',
    title: 'Dot Plot',
    data: {
      source: {
        type: 'inline',
        data: generateCategoricalData(['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta'])
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [50, 550], nice: true },
      y: { type: 'point', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 350] }
    },
    layers: [
      {
        id: 'dots',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'value', scale: 'x' },
          y: { field: 'category', scale: 'y' },
          size: { value: 6 },
          fill: { value: 'steelblue' }
        }
      }
    ]
  },

  beeswarm: {
    id: 'beeswarm',
    title: 'Beeswarm Plot',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          value: Math.random() * 100,
          category: `Group ${Math.floor(Math.random() * 3) + 1}`,
          id: i
        }))
      },
      transforms: [
        { type: 'dodge', params: { radius: 4, x: 'value' } }
      ],
      fields: [
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' }
      ]
    },
    space: { width: 800, height: 200 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [50, 750] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'swarm',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y', transform: [{ type: 'offset', params: { offset: 100 } }] },
          color: { field: 'category', scale: 'color' },
          size: { value: 3 }
        }
      }
    ]
  },

  // === PIE CHARTS ===
  pieChart: {
    id: 'pie-chart',
    title: 'Pie Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { category: 'Mobile', value: 45 },
          { category: 'Desktop', value: 35 },
          { category: 'Tablet', value: 20 }
        ]
      },
      transforms: [
        { type: 'pie', params: { value: 'value' } }
      ],
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'startAngle', type: 'quantitative', accessor: 'startAngle' },
        { name: 'endAngle', type: 'quantitative', accessor: 'endAngle' }
      ]
    },
    space: { width: 400, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Set3' }
    },
    layers: [
      {
        id: 'slices',
        mark: { type: 'arc', generator: { type: 'arc', params: { innerRadius: 0, outerRadius: 150 } } },
        encoding: {
          startAngle: { field: 'startAngle' },
          endAngle: { field: 'endAngle' },
          color: { field: 'category', scale: 'color' },
          stroke: { value: 'white' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  donutChart: {
    id: 'donut-chart',
    title: 'Donut Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { segment: 'Q1', revenue: 250000 },
          { segment: 'Q2', revenue: 320000 },
          { segment: 'Q3', revenue: 180000 },
          { segment: 'Q4', revenue: 420000 }
        ]
      },
      transforms: [
        { type: 'pie', params: { value: 'revenue' } }
      ],
      fields: [
        { name: 'segment', type: 'nominal', accessor: 'segment' },
        { name: 'revenue', type: 'quantitative', accessor: 'revenue' },
        { name: 'startAngle', type: 'quantitative', accessor: 'startAngle' },
        { name: 'endAngle', type: 'quantitative', accessor: 'endAngle' }
      ]
    },
    space: { width: 400, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Spectral' }
    },
    layers: [
      {
        id: 'arcs',
        mark: { type: 'arc', generator: { type: 'arc', params: { innerRadius: 60, outerRadius: 150 } } },
        encoding: {
          startAngle: { field: 'startAngle' },
          endAngle: { field: 'endAngle' },
          color: { field: 'segment', scale: 'color' },
          stroke: { value: 'white' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  radialBarChart: {
    id: 'radial-bar-chart',
    title: 'Radial Bar Chart',
    data: {
      source: {
        type: 'inline',
        data: generateCategoricalData(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'])
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 500, height: 500, coordinates: [{ id: 'polar', type: 'polar', origin: [250, 250] }] },
    scales: {
      angle: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [0, 2 * Math.PI] },
      radius: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'max', transform: values => [0, Math.max(...values)] }, range: [50, 200] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'arc', generator: { type: 'arc' } },
        encoding: {
          startAngle: { field: 'category', scale: 'angle' },
          endAngle: { field: 'category', scale: 'angle', transform: [{ type: 'offset', params: { offset: 0.8 } }] },
          innerRadius: { value: 50 },
          outerRadius: { field: 'value', scale: 'radius' },
          color: { field: 'category', scale: 'color' }
        }
      }
    ]
  },

  // === STATISTICAL CHARTS ===
  histogram: {
    id: 'histogram',
    title: 'Histogram',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 1000 }, () => ({ value: Math.random() * 100 }))
      },
      transforms: [
        { type: 'bin', params: { field: 'value', thresholds: 20 } }
      ],
      fields: [
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'count', type: 'quantitative', accessor: 'length' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'linear', range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'count', method: 'max', transform: values => [0, Math.max(...values)] }, range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'bins',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0', scale: 'x' },
          y: { field: 'count', scale: 'y' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'count', scale: 'y', transform: [{ type: 'offset', params: { offset: 350, operation: 'subtract' } }] },
          fill: { value: 'steelblue' }
        }
      }
    ]
  },

  boxPlot: {
    id: 'box-plot',
    title: 'Box Plot',
    data: {
      source: {
        type: 'inline',
        data: ['Group A', 'Group B', 'Group C'].flatMap(group => 
          Array.from({ length: 100 }, () => ({
            group,
            value: Math.random() * 50 + (group === 'Group A' ? 20 : group === 'Group B' ? 40 : 60)
          }))
        )
      },
      transforms: [
        { type: 'group', params: { by: 'group' } },
        { type: 'boxplot', params: { value: 'value' } }
      ],
      fields: [
        { name: 'group', type: 'nominal', accessor: 'group' },
        { name: 'q1', type: 'quantitative', accessor: 'q1' },
        { name: 'median', type: 'quantitative', accessor: 'median' },
        { name: 'q3', type: 'quantitative', accessor: 'q3' },
        { name: 'min', type: 'quantitative', accessor: 'min' },
        { name: 'max', type: 'quantitative', accessor: 'max' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'group', method: 'values' }, range: [50, 550], params: { padding: 0.2 } },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'boxes',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'group', scale: 'x' },
          y: { field: 'q3', scale: 'y' },
          width: { value: 40 },
          height: { field: 'q1', transform: [{ type: 'offset', params: { offset: 'q3', operation: 'subtract' } }] },
          fill: { value: 'lightblue' },
          stroke: { value: 'black' }
        }
      }
    ]
  },

  violinPlot: {
    id: 'violin-plot',
    title: 'Violin Plot',
    data: {
      source: {
        type: 'inline',
        data: ['Group A', 'Group B', 'Group C'].flatMap(group => 
          Array.from({ length: 200 }, () => ({
            group,
            value: Math.random() * 50 + (group === 'Group A' ? 20 : group === 'Group B' ? 40 : 60)
          }))
        )
      },
      transforms: [
        { type: 'group', params: { by: 'group' } },
        { type: 'density', params: { value: 'value', bandwidth: 5 } }
      ],
      fields: [
        { name: 'group', type: 'nominal', accessor: 'group' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'density', type: 'quantitative', accessor: 'density' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'group', method: 'values' }, range: [50, 550], params: { padding: 0.2 } },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'violins',
        mark: { type: 'area', generator: { type: 'area', curve: 'curveBasis' } },
        encoding: {
          x: { field: 'group', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          fill: { value: 'lightblue' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  densityContour: {
    id: 'density-contour',
    title: 'Density Contour Plot',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(500)
      },
      transforms: [
        { type: 'contour', params: { x: 'x', y: 'y', bandwidth: 10, thresholds: 10 } }
      ],
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'density', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'x', method: 'extent' }, range: [50, 550] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'y', method: 'extent' }, range: [350, 50] },
      color: { type: 'sequential', scheme: 'Blues' }
    },
    layers: [
      {
        id: 'contours',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { field: 'density', scale: 'color' },
          stroke: { value: 'white' },
          strokeWidth: { value: 0.5 }
        }
      }
    ]
  },

  hexbin: {
    id: 'hexbin',
    title: 'Hexbin Plot',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(1000)
      },
      transforms: [
        { type: 'hexbin', params: { x: 'x', y: 'y', radius: 10 } }
      ],
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'count', type: 'quantitative', accessor: 'length' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'x', method: 'extent' }, range: [50, 550] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'y', method: 'extent' }, range: [350, 50] },
      color: { type: 'sequential', scheme: 'YlOrRd' }
    },
    layers: [
      {
        id: 'hexagons',
        mark: { type: 'path', generator: { type: 'hexbin' } },
        encoding: {
          d: { field: 'path' },
          fill: { field: 'count', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  heatmap: {
    id: 'heatmap',
    title: 'Heatmap',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          x: Math.floor(i / 10),
          y: i % 10,
          value: Math.random() * 100
        }))
      },
      fields: [
        { name: 'x', type: 'ordinal', accessor: 'x' },
        { name: 'y', type: 'ordinal', accessor: 'y' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 500, height: 500 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'x', method: 'values' }, range: [50, 450] },
      y: { type: 'band', domainFrom: { data: 'main', field: 'y', method: 'values' }, range: [50, 450] },
      color: { type: 'sequential', scheme: 'Viridis' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          width: { value: 40 },
          height: { value: 40 },
          fill: { field: 'value', scale: 'color' }
        }
      }
    ]
  },

  calendar: {
    id: 'calendar',
    title: 'Calendar Heatmap',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 365 }, (_, i) => ({
          date: new Date(2023, 0, i + 1),
          value: Math.random() * 100,
          day: i % 7,
          week: Math.floor(i / 7)
        }))
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'day', type: 'ordinal', accessor: 'day' },
        { name: 'week', type: 'ordinal', accessor: 'week' }
      ]
    },
    space: { width: 900, height: 200 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'week', method: 'extent' }, range: [50, 850] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'day', method: 'extent' }, range: [50, 150] },
      color: { type: 'sequential', scheme: 'RdYlBu' }
    },
    layers: [
      {
        id: 'days',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'week', scale: 'x' },
          y: { field: 'day', scale: 'y' },
          width: { value: 15 },
          height: { value: 15 },
          fill: { field: 'value', scale: 'color' }
        }
      }
    ]
  },

  ridgelinePlot: {
    id: 'ridgeline-plot',
    title: 'Ridgeline Plot',
    data: {
      source: {
        type: 'inline',
        data: ['Group A', 'Group B', 'Group C', 'Group D'].flatMap(group => 
          Array.from({ length: 100 }, () => ({
            group,
            value: Math.random() * 50 + (group.charCodeAt(6) - 65) * 20
          }))
        )
      },
      transforms: [
        { type: 'group', params: { by: 'group' } },
        { type: 'density', params: { value: 'value', bandwidth: 5 } }
      ],
      fields: [
        { name: 'group', type: 'nominal', accessor: 'group' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'density', type: 'quantitative', accessor: 'density' }
      ]
    },
    space: { width: 800, height: 500 },
    scales: {
      x: { type: 'linear', range: [50, 750] },
      y: { type: 'point', domainFrom: { data: 'main', field: 'group', method: 'values' }, range: [50, 450] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'ridges',
        mark: { type: 'area', generator: { type: 'area', curve: 'curveBasis' } },
        encoding: {
          x: { field: 'value', scale: 'x' },
          y: { field: 'group', scale: 'y' },
          fill: { field: 'group', scale: 'color' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  parallelCoordinates: {
    id: 'parallel-coordinates',
    title: 'Parallel Coordinates',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          id: i,
          metric1: Math.random() * 100,
          metric2: Math.random() * 50 + 25,
          metric3: Math.random() * 75 + 10,
          metric4: Math.random() * 90 + 5,
          category: `Type ${Math.floor(Math.random() * 3) + 1}`
        }))
      },
      fields: [
        { name: 'metric1', type: 'quantitative', accessor: 'metric1' },
        { name: 'metric2', type: 'quantitative', accessor: 'metric2' },
        { name: 'metric3', type: 'quantitative', accessor: 'metric3' },
        { name: 'metric4', type: 'quantitative', accessor: 'metric4' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      metric1: { type: 'linear', range: [50, 350] },
      metric2: { type: 'linear', range: [50, 350] },
      metric3: { type: 'linear', range: [50, 350] },
      metric4: { type: 'linear', range: [50, 350] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'lines',
        mark: { type: 'line' },
        encoding: {
          stroke: { field: 'category', scale: 'color' },
          opacity: { value: 0.6 }
        }
      }
    ]
  },

  splom: {
    id: 'splom',
    title: 'Scatterplot Matrix (SPLOM)',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(100).map(d => ({
          ...d,
          metric1: d.x,
          metric2: d.y,
          metric3: Math.random() * 100,
          metric4: Math.random() * 100
        }))
      },
      fields: [
        { name: 'metric1', type: 'quantitative', accessor: 'metric1' },
        { name: 'metric2', type: 'quantitative', accessor: 'metric2' },
        { name: 'metric3', type: 'quantitative', accessor: 'metric3' },
        { name: 'metric4', type: 'quantitative', accessor: 'metric4' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'matrix',
        mark: { type: 'circle' },
        encoding: {
          color: { field: 'category', scale: 'color' },
          size: { value: 3 },
          opacity: { value: 0.6 }
        }
      }
    ]
  },

  qqPlot: {
    id: 'qq-plot',
    title: 'Q-Q Plot',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          sample1: Math.random() * 100,
          sample2: Math.random() * 100,
          quantile: i / 99
        }))
      },
      transforms: [
        { type: 'quantile', params: { field1: 'sample1', field2: 'sample2' } }
      ],
      fields: [
        { name: 'q1', type: 'quantitative', accessor: 'q1' },
        { name: 'q2', type: 'quantitative', accessor: 'q2' }
      ]
    },
    space: { width: 400, height: 400 },
    scales: {
      x: { type: 'linear', range: [50, 350], nice: true },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'q1', scale: 'x' },
          y: { field: 'q2', scale: 'y' },
          size: { value: 3 },
          fill: { value: 'steelblue' }
        }
      }
    ]
  },

  // === HIERARCHICAL CHARTS ===
  treemap: {
    id: 'treemap',
    title: 'Treemap',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(3, 4)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'treemap', params: { size: [700, 350], padding: 1 } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'depth', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  sunburst: {
    id: 'sunburst',
    title: 'Sunburst Chart',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(3, 3)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'partition', params: { size: [2 * Math.PI, 200] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 500, height: 500, coordinates: [{ id: 'polar', type: 'polar', origin: [250, 250] }] },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'arcs',
        mark: { type: 'arc', generator: { type: 'arc' } },
        encoding: {
          startAngle: { field: 'x0' },
          endAngle: { field: 'x1' },
          innerRadius: { field: 'y0' },
          outerRadius: { field: 'y1' },
          fill: { field: 'depth', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  icicle: {
    id: 'icicle',
    title: 'Icicle Chart',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'partition', params: { size: [700, 350] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'sequential', scheme: 'Blues' }
    },
    layers: [
      {
        id: 'rectangles',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'depth', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  pack: {
    id: 'pack',
    title: 'Circle Packing',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(3, 5)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'pack', params: { size: [700, 350], padding: 3 } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'r', type: 'quantitative', accessor: 'r' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Pastel1' }
    },
    layers: [
      {
        id: 'circles',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          r: { field: 'r' },
          fill: { field: 'depth', scale: 'color' },
          stroke: { value: 'white' },
          opacity: { value: 0.8 }
        }
      }
    ]
  },

  tree: {
    id: 'tree',
    title: 'Tree Diagram',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 2)
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'tree', params: { size: [350, 700] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.y' },
          y: { field: 'source.x' },
          x2: { field: 'target.y' },
          y2: { field: 'target.x' },
          stroke: { value: '#999' }
        }
      },
      {
        id: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'y' },
          y: { field: 'x' },
          r: { value: 4 },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  cluster: {
    id: 'cluster',
    title: 'Cluster Dendrogram',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'cluster', params: { size: [350, 700] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Set3' }
    },
    layers: [
      {
        id: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.y' },
          y: { field: 'source.x' },
          x2: { field: 'target.y' },
          y2: { field: 'target.x' },
          stroke: { value: '#555' }
        }
      },
      {
        id: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'y' },
          y: { field: 'x' },
          r: { value: 3 },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  indentedTree: {
    id: 'indented-tree',
    title: 'Indented Tree',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: {} }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 600, height: 500 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'nodes',
        mark: { type: 'text' },
        encoding: {
          x: { field: 'depth', transform: [{ type: 'scale', params: { factor: 20 } }, { type: 'offset', params: { offset: 20 } }] },
          y: { field: 'index', transform: [{ type: 'scale', params: { factor: 20 } }] },
          text: { field: 'name' },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  radialTree: {
    id: 'radial-tree',
    title: 'Radial Tree',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(3, 4)
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'tree', params: { size: [2 * Math.PI, 150] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' }
      ]
    },
    space: { width: 500, height: 500, coordinates: [{ id: 'polar', type: 'polar', origin: [250, 250] }] },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        mark: { type: 'line' },
        encoding: {
          stroke: { value: '#999' }
        }
      },
      {
        id: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          r: { value: 3 },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  radialCluster: {
    id: 'radial-cluster',
    title: 'Radial Cluster',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(3, 4)
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'cluster', params: { size: [2 * Math.PI, 150] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' }
      ]
    },
    space: { width: 500, height: 500, coordinates: [{ id: 'polar', type: 'polar', origin: [250, 250] }] },
    scales: {
      color: { type: 'ordinal', scheme: 'Set2' }
    },
    layers: [
      {
        id: 'links',
        mark: { type: 'line' },
        encoding: {
          stroke: { value: '#555' }
        }
      },
      {
        id: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          r: { value: 2.5 },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  // === NETWORK CHARTS ===
  forceDirectedGraph: {
    id: 'force-directed-graph',
    title: 'Force-Directed Graph',
    data: {
      source: {
        type: 'inline',
        data: generateNetworkData(25, 0.2)
      },
      transforms: [
        {
          type: 'force',
          params: {
            forces: {
              link: { distance: 50, strength: 0.5 },
              manyBody: { strength: -300 },
              center: { x: 400, y: 300 }
            }
          }
        }
      ],
      fields: [
        { name: 'id', type: 'nominal', accessor: 'id' },
        { name: 'group', type: 'nominal', accessor: 'group' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        data: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.x' },
          y: { field: 'source.y' },
          x2: { field: 'target.x' },
          y2: { field: 'target.y' },
          stroke: { value: '#999' },
          strokeWidth: { field: 'value', transform: [{ type: 'sqrt' }] }
        }
      },
      {
        id: 'nodes',
        data: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          r: { value: 5 },
          fill: { field: 'group', scale: 'color' },
          stroke: { value: '#fff' }
        }
      }
    ]
  },

  arcDiagram: {
    id: 'arc-diagram',
    title: 'Arc Diagram',
    data: {
      source: {
        type: 'inline',
        data: generateNetworkData(15, 0.3)
      },
      fields: [
        { name: 'id', type: 'nominal', accessor: 'id' },
        { name: 'group', type: 'nominal', accessor: 'group' },
        { name: 'index', type: 'quantitative', accessor: 'index' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'point', domainFrom: { data: 'nodes', field: 'id', method: 'values' }, range: [50, 750] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'arcs',
        data: 'links',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'arcPath' },
          stroke: { value: 'steelblue' },
          fill: { value: 'none' }
        }
      },
      {
        id: 'nodes',
        data: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'id', scale: 'x' },
          y: { value: 350 },
          r: { value: 4 },
          fill: { field: 'group', scale: 'color' }
        }
      }
    ]
  },

  sankey: {
    id: 'sankey',
    title: 'Sankey Diagram',
    data: {
      source: {
        type: 'inline',
        data: {
          nodes: [
            { id: 'Source A' }, { id: 'Source B' }, { id: 'Source C' },
            { id: 'Target X' }, { id: 'Target Y' }, { id: 'Target Z' }
          ],
          links: [
            { source: 'Source A', target: 'Target X', value: 50 },
            { source: 'Source A', target: 'Target Y', value: 30 },
            { source: 'Source B', target: 'Target Y', value: 40 },
            { source: 'Source B', target: 'Target Z', value: 35 },
            { source: 'Source C', target: 'Target Z', value: 25 }
          ]
        }
      },
      transforms: [
        { type: 'sankey', params: { nodeWidth: 15, nodePadding: 10 } }
      ],
      fields: [
        { name: 'id', type: 'nominal', accessor: 'id' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        data: 'links',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { value: 'none' },
          stroke: { value: '#999' },
          strokeWidth: { field: 'width' }
        }
      },
      {
        id: 'nodes',
        data: 'nodes',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'category', scale: 'color' }
        }
      }
    ]
  },

  chordDiagram: {
    id: 'chord-diagram',
    title: 'Chord Diagram',
    data: {
      source: {
        type: 'inline',
        data: [
          [11975,  5871, 8916, 2868],
          [ 1951, 10048, 2060, 6171],
          [ 8010, 16145, 8090, 8045],
          [ 1013,   990,  940, 6907]
        ]
      },
      transforms: [
        { type: 'chord', params: { padAngle: 0.05 } }
      ],
      fields: [
        { name: 'source', type: 'quantitative', accessor: 'source' },
        { name: 'target', type: 'quantitative', accessor: 'target' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 500, height: 500, coordinates: [{ id: 'polar', type: 'polar', origin: [250, 250] }] },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'chords',
        mark: { type: 'path', generator: { type: 'chord' } },
        encoding: {
          d: { field: 'path' },
          fill: { field: 'source.index', scale: 'color' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  hierarchicalEdgeBundling: {
    id: 'hierarchical-edge-bundling',
    title: 'Hierarchical Edge Bundling',
    data: {
      source: {
        type: 'inline',
        data: {
          ...generateHierarchicalData(3, 4),
          links: Array.from({ length: 20 }, () => ({
            source: Math.floor(Math.random() * 15),
            target: Math.floor(Math.random() * 15)
          }))
        }
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'cluster', params: { size: [2 * Math.PI, 200] } },
        { type: 'bundle', params: { beta: 0.85 } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' }
      ]
    },
    space: { width: 600, height: 600, coordinates: [{ id: 'polar', type: 'polar', origin: [300, 300] }] },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'bundles',
        mark: { type: 'path', generator: { type: 'line', curve: 'curveBundle' } },
        encoding: {
          d: { field: 'path' },
          stroke: { value: 'steelblue' },
          opacity: { value: 0.6 }
        }
      }
    ]
  },

  // === GEOGRAPHIC CHARTS ===
  choropleth: {
    id: 'choropleth',
    title: 'Choropleth Map',
    data: {
      source: {
        type: 'inline',
        data: generateGeographicData()
      },
      fields: [
        { name: 'state', type: 'nominal', accessor: 'state' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {
      color: { type: 'sequential', scheme: 'Blues', domainFrom: { data: 'main', field: 'value', method: 'extent' } }
    },
    layers: [
      {
        id: 'states',
        mark: { type: 'geoshape', generator: { type: 'path' } },
        encoding: {
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'white' },
          strokeWidth: { value: 0.5 }
        }
      }
    ]
  },

  cartogram: {
    id: 'cartogram',
    title: 'Cartogram',
    data: {
      source: {
        type: 'inline',
        data: generateGeographicData()
      },
      transforms: [
        { type: 'cartogram', params: { value: 'value' } }
      ],
      fields: [
        { name: 'state', type: 'nominal', accessor: 'state' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {
      color: { type: 'sequential', scheme: 'Reds' }
    },
    layers: [
      {
        id: 'regions',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  spikeMap: {
    id: 'spike-map',
    title: 'Spike Map',
    data: {
      source: {
        type: 'inline',
        data: [
          { city: 'New York', lat: 40.7128, lon: -74.0060, population: 8400000 },
          { city: 'Los Angeles', lat: 34.0522, lon: -118.2437, population: 3900000 },
          { city: 'Chicago', lat: 41.8781, lon: -87.6298, population: 2700000 },
          { city: 'Houston', lat: 29.7604, lon: -95.3698, population: 2300000 },
          { city: 'Phoenix', lat: 33.4484, lon: -112.0740, population: 1600000 }
        ]
      },
      fields: [
        { name: 'city', type: 'nominal', accessor: 'city' },
        { name: 'lat', type: 'quantitative', accessor: 'lat' },
        { name: 'lon', type: 'quantitative', accessor: 'lon' },
        { name: 'population', type: 'quantitative', accessor: 'population' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {
      height: { type: 'sqrt', domainFrom: { data: 'main', field: 'population', method: 'extent' }, range: [5, 100] },
      color: { type: 'sequential', scheme: 'Reds' }
    },
    layers: [
      {
        id: 'spikes',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'lon', transform: [{ type: 'projection' }] },
          y: { field: 'lat', transform: [{ type: 'projection' }] },
          x2: { field: 'lon', transform: [{ type: 'projection' }] },
          y2: { field: 'lat', transform: [{ type: 'projection' }, { type: 'offset', params: { offset: 'height' } }] },
          stroke: { field: 'population', scale: 'color' },
          strokeWidth: { value: 3 }
        }
      }
    ]
  },

  bubbleMap: {
    id: 'bubble-map',
    title: 'Bubble Map',
    data: {
      source: {
        type: 'inline',
        data: [
          { city: 'New York', lat: 40.7128, lon: -74.0060, population: 8400000 },
          { city: 'Los Angeles', lat: 34.0522, lon: -118.2437, population: 3900000 },
          { city: 'Chicago', lat: 41.8781, lon: -87.6298, population: 2700000 },
          { city: 'Houston', lat: 29.7604, lon: -95.3698, population: 2300000 },
          { city: 'Phoenix', lat: 33.4484, lon: -112.0740, population: 1600000 },
          { city: 'Philadelphia', lat: 39.9526, lon: -75.1652, population: 1500000 }
        ]
      },
      fields: [
        { name: 'city', type: 'nominal', accessor: 'city' },
        { name: 'lat', type: 'quantitative', accessor: 'lat' },
        { name: 'lon', type: 'quantitative', accessor: 'lon' },
        { name: 'population', type: 'quantitative', accessor: 'population' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {
      size: { type: 'sqrt', domainFrom: { data: 'main', field: 'population', method: 'extent' }, range: [5, 40] },
      color: { type: 'sequential', scheme: 'Blues' }
    },
    layers: [
      {
        id: 'bubbles',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'lon', transform: [{ type: 'projection' }] },
          y: { field: 'lat', transform: [{ type: 'projection' }] },
          r: { field: 'population', scale: 'size' },
          fill: { field: 'population', scale: 'color' },
          opacity: { value: 0.7 },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  // === SPECIALIZED CHARTS ===
  candlestickChart: {
    id: 'candlestick-chart',
    title: 'Candlestick Chart',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 30 }, (_, i) => {
          const open = 100 + Math.random() * 50;
          const close = open + (Math.random() - 0.5) * 10;
          const high = Math.max(open, close) + Math.random() * 5;
          const low = Math.min(open, close) - Math.random() * 5;
          return {
            date: new Date(2023, 0, i + 1),
            open,
            high,
            low,
            close,
            volume: Math.floor(Math.random() * 1000000)
          };
        })
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'open', type: 'quantitative', accessor: 'open' },
        { name: 'high', type: 'quantitative', accessor: 'high' },
        { name: 'low', type: 'quantitative', accessor: 'low' },
        { name: 'close', type: 'quantitative', accessor: 'close' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'date', method: 'values' }, range: [50, 750], params: { padding: 0.1 } },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'wicks',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'low', scale: 'y' },
          x2: { field: 'date', scale: 'x' },
          y2: { field: 'high', scale: 'y' },
          stroke: { value: 'black' }
        }
      },
      {
        id: 'bodies',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'close', scale: 'y' },
          width: { value: 8 },
          height: { field: 'open', transform: [{ type: 'offset', params: { offset: 'close', operation: 'subtract' } }] },
          fill: { field: 'close', transform: [{ type: 'compare', params: { field: 'open', trueValue: 'green', falseValue: 'red' } }] }
        }
      }
    ]
  },

  bollingerBands: {
    id: 'bollinger-bands',
    title: 'Bollinger Bands',
    data: {
      source: {
        type: 'inline',
        data: generateStockData(['STOCK'], 100)[0]
      },
      transforms: [
        { type: 'bollinger', params: { field: 'price', period: 20, multiplier: 2 } }
      ],
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'price', type: 'quantitative', accessor: 'price' },
        { name: 'upperBand', type: 'quantitative', accessor: 'upperBand' },
        { name: 'lowerBand', type: 'quantitative', accessor: 'lowerBand' },
        { name: 'movingAverage', type: 'quantitative', accessor: 'movingAverage' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'bands',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y0: { field: 'lowerBand', scale: 'y' },
          y1: { field: 'upperBand', scale: 'y' },
          fill: { value: 'lightblue' },
          opacity: { value: 0.3 }
        }
      },
      {
        id: 'price-line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'price', scale: 'y' },
          stroke: { value: 'steelblue' }
        }
      }
    ]
  },

  horizonChart: {
    id: 'horizon-chart',
    title: 'Horizon Chart',
    data: {
      source: {
        type: 'inline',
        data: ['Series A', 'Series B', 'Series C', 'Series D'].flatMap(series =>
          Array.from({ length: 100 }, (_, i) => ({
            series,
            date: new Date(2023, 0, i + 1),
            value: Math.random() * 50 + Math.sin(i * 0.1) * 20
          }))
        )
      },
      fields: [
        { name: 'series', type: 'nominal', accessor: 'series' },
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 200 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [0, 40] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'horizons',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          fill: { field: 'series', scale: 'color' }
        }
      }
    ]
  },

  slopeChart: {
    id: 'slope-chart',
    title: 'Slope Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { country: 'USA', year2010: 75, year2020: 82 },
          { country: 'China', year2010: 45, year2020: 68 },
          { country: 'Japan', year2010: 85, year2020: 88 },
          { country: 'Germany', year2010: 78, year2020: 81 },
          { country: 'India', year2010: 35, year2020: 55 }
        ]
      },
      fields: [
        { name: 'country', type: 'nominal', accessor: 'country' },
        { name: 'year2010', type: 'quantitative', accessor: 'year2010' },
        { name: 'year2020', type: 'quantitative', accessor: 'year2020' }
      ]
    },
    space: { width: 400, height: 300 },
    scales: {
      x: { type: 'point', domain: ['2010', '2020'], range: [50, 350] },
      y: { type: 'linear', range: [250, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'slopes',
        mark: { type: 'line' },
        encoding: {
          stroke: { field: 'country', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  marimekko: {
    id: 'marimekko',
    title: 'Marimekko Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { market: 'North America', segment: 'Premium', value: 150 },
          { market: 'North America', segment: 'Standard', value: 200 },
          { market: 'Europe', segment: 'Premium', value: 120 },
          { market: 'Europe', segment: 'Standard', value: 180 },
          { market: 'Asia', segment: 'Premium', value: 80 },
          { market: 'Asia', segment: 'Standard', value: 250 }
        ]
      },
      transforms: [
        { type: 'treemap', params: { tile: 'sliceDice' } }
      ],
      fields: [
        { name: 'market', type: 'nominal', accessor: 'market' },
        { name: 'segment', type: 'nominal', accessor: 'segment' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Set3' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'segment', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  timeline: {
    id: 'timeline',
    title: 'Timeline Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { event: 'Project Start', date: new Date(2023, 0, 1), duration: 30, category: 'Planning' },
          { event: 'Design Phase', date: new Date(2023, 1, 1), duration: 45, category: 'Design' },
          { event: 'Development', date: new Date(2023, 2, 15), duration: 90, category: 'Development' },
          { event: 'Testing', date: new Date(2023, 5, 1), duration: 30, category: 'Testing' },
          { event: 'Deployment', date: new Date(2023, 6, 1), duration: 15, category: 'Deployment' }
        ]
      },
      fields: [
        { name: 'event', type: 'nominal', accessor: 'event' },
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'duration', type: 'quantitative', accessor: 'duration' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 800, height: 300 },
    scales: {
      x: { type: 'time', range: [50, 750] },
      y: { type: 'band', domainFrom: { data: 'main', field: 'event', method: 'values' }, range: [50, 250], params: { padding: 0.1 } },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'event', scale: 'y' },
          width: { field: 'duration', transform: [{ type: 'scale', params: { factor: 2 } }] },
          height: { value: 20 },
          fill: { field: 'category', scale: 'color' }
        }
      }
    ]
  },

  gantt: {
    id: 'gantt',
    title: 'Gantt Chart',
    data: {
      source: {
        type: 'inline',
        data: [
          { task: 'Task 1', start: new Date(2023, 0, 1), end: new Date(2023, 0, 15), progress: 100, category: 'Phase 1' },
          { task: 'Task 2', start: new Date(2023, 0, 10), end: new Date(2023, 1, 5), progress: 75, category: 'Phase 1' },
          { task: 'Task 3', start: new Date(2023, 1, 1), end: new Date(2023, 2, 1), progress: 50, category: 'Phase 2' },
          { task: 'Task 4', start: new Date(2023, 1, 15), end: new Date(2023, 2, 15), progress: 25, category: 'Phase 2' },
          { task: 'Task 5', start: new Date(2023, 2, 1), end: new Date(2023, 3, 1), progress: 0, category: 'Phase 3' }
        ]
      },
      fields: [
        { name: 'task', type: 'nominal', accessor: 'task' },
        { name: 'start', type: 'temporal', accessor: 'start' },
        { name: 'end', type: 'temporal', accessor: 'end' },
        { name: 'progress', type: 'quantitative', accessor: 'progress' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 800, height: 300 },
    scales: {
      x: { type: 'time', range: [50, 750] },
      y: { type: 'band', domainFrom: { data: 'main', field: 'task', method: 'values' }, range: [50, 250], params: { padding: 0.1 } },
      color: { type: 'ordinal', scheme: 'Set2' }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'start', scale: 'x' },
          y: { field: 'task', scale: 'y' },
          width: { field: 'end', transform: [{ type: 'offset', params: { offset: 'start', operation: 'subtract' } }] },
          height: { value: 20 },
          fill: { field: 'category', scale: 'color' },
          opacity: { value: 0.8 }
        }
      }
    ]
  },

  differenceChart: {
    id: 'difference-chart',
    title: 'Difference Chart',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 50 }, (_, i) => ({
          date: new Date(2023, 0, i + 1),
          series1: Math.random() * 50 + 25,
          series2: Math.random() * 50 + 30
        }))
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'series1', type: 'quantitative', accessor: 'series1' },
        { name: 'series2', type: 'quantitative', accessor: 'series2' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'area-positive',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y0: { field: 'series1', scale: 'y' },
          y1: { field: 'series2', scale: 'y' },
          fill: { value: 'green' },
          opacity: { value: 0.5 }
        },
        when: { type: 'expression', test: 'd => d.series2 > d.series1' }
      },
      {
        id: 'area-negative',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y0: { field: 'series1', scale: 'y' },
          y1: { field: 'series2', scale: 'y' },
          fill: { value: 'red' },
          opacity: { value: 0.5 }
        },
        when: { type: 'expression', test: 'd => d.series2 < d.series1' }
      }
    ]
  },

  // === RADIAL CHARTS ===
  radialAreaChart: {
    id: 'radial-area-chart',
    title: 'Radial Area Chart',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 24 }, (_, i) => ({
          hour: i,
          value: Math.random() * 50 + 25 + Math.sin(i * Math.PI / 12) * 15
        }))
      },
      fields: [
        { name: 'hour', type: 'ordinal', accessor: 'hour' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 400, height: 400, coordinates: [{ id: 'polar', type: 'polar', origin: [200, 200] }] },
    scales: {
      angle: { type: 'linear', domainFrom: { data: 'main', field: 'hour', method: 'extent' }, range: [0, 2 * Math.PI] },
      radius: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [20, 150] }
    },
    layers: [
      {
        id: 'area',
        mark: { type: 'area', generator: { type: 'areaRadial' } },
        encoding: {
          angle: { field: 'hour', scale: 'angle' },
          innerRadius: { value: 20 },
          outerRadius: { field: 'value', scale: 'radius' },
          fill: { value: 'steelblue' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  // === ANIMATED CHARTS ===
  animatedTreemap: {
    id: 'animated-treemap',
    title: 'Animated Treemap',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(3, 4)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'treemap', params: { size: [700, 350], padding: 1 } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'sequential', scheme: 'Viridis' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'value', scale: 'color' }
        }
      }
    ],
    animations: [
      {
        trigger: 'load',
        sequence: [
          {
            target: '.cells rect',
            properties: { opacity: 0, transform: 'scale(0)' },
            duration: 0
          },
          {
            target: '.cells rect',
            properties: { opacity: 1, transform: 'scale(1)' },
            duration: 1000,
            easing: 'easeBackOut'
          }
        ]
      }
    ]
  },

  arcTween: {
    id: 'arc-tween',
    title: 'Arc Tween Animation',
    data: {
      source: {
        type: 'inline',
        data: [{ value: 0.3 }]
      },
      fields: [
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 400, height: 400 },
    scales: {},
    layers: [
      {
        id: 'background',
        mark: { type: 'arc', generator: { type: 'arc', params: { innerRadius: 80, outerRadius: 120, startAngle: 0, endAngle: 2 * Math.PI } } },
        encoding: {
          fill: { value: '#ddd' }
        }
      },
      {
        id: 'foreground',
        mark: { type: 'arc', generator: { type: 'arc', params: { innerRadius: 80, outerRadius: 120, startAngle: 0 } } },
        encoding: {
          endAngle: { field: 'value', transform: [{ type: 'scale', params: { factor: 2 * Math.PI } }] },
          fill: { value: 'orange' }
        }
      }
    ],
    animations: [
      {
        trigger: 'load',
        sequence: [
          {
            target: '.foreground path',
            properties: { 'data-end-angle': '0' },
            duration: 0
          },
          {
            target: '.foreground path',
            properties: { 'data-end-angle': '6.28' },
            duration: 2000,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  // === GEOGRAPHIC PROJECTIONS ===
  orthographic: {
    id: 'orthographic',
    title: 'Orthographic Projection',
    data: {
      source: {
        type: 'inline',
        data: generateGeographicData()
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { 
      width: 500, 
      height: 500,
      coordinates: [{
        id: 'globe',
        type: 'geographic',
        projection: { type: 'orthographic', scale: 200, translate: [250, 250] }
      }]
    },
    scales: {
      color: { type: 'sequential', scheme: 'Blues' }
    },
    layers: [
      {
        id: 'sphere',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#f0f8ff' },
          stroke: { value: '#000' }
        }
      },
      {
        id: 'countries',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  stereographic: {
    id: 'stereographic',
    title: 'Stereographic Projection',
    data: {
      source: {
        type: 'inline',
        data: generateGeographicData()
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { 
      width: 600, 
      height: 600,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'stereographic', scale: 150, translate: [300, 300] }
      }]
    },
    scales: {
      color: { type: 'sequential', scheme: 'Greens' }
    },
    layers: [
      {
        id: 'regions',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  // === CONTOUR CHARTS ===
  contours: {
    id: 'contours',
    title: 'Contour Plot',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 2500 }, (_, i) => {
          const x = (i % 50) / 49;
          const y = Math.floor(i / 50) / 49;
          return {
            x,
            y,
            z: Math.sin(x * 4 * Math.PI) * Math.cos(y * 4 * Math.PI)
          };
        })
      },
      transforms: [
        { type: 'contour', params: { x: 'x', y: 'y', z: 'z', thresholds: 10 } }
      ],
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'z', type: 'quantitative', accessor: 'z' }
      ]
    },
    space: { width: 500, height: 500 },
    scales: {
      x: { type: 'linear', range: [50, 450] },
      y: { type: 'linear', range: [450, 50] },
      color: { type: 'sequential', scheme: 'Viridis' }
    },
    layers: [
      {
        id: 'contours',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  // === REAL-TIME CHARTS ===
  realtimeChart: {
    id: 'realtime-chart',
    title: 'Real-time Chart',
    data: {
      source: {
        type: 'generated',
        options: { count: 50, type: 'timeseries' }
      },
      transforms: [
        { type: 'window', params: { size: 50, slide: 1 } }
      ],
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 300 },
    scales: {
      x: { type: 'time', range: [50, 750] },
      y: { type: 'linear', range: [250, 50], nice: true }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line', curve: 'curveMonotoneX' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 2 }
        }
      }
    ],
    animations: [
      {
        trigger: 'update',
        sequence: [
          {
            target: '.line path',
            properties: { transform: 'translateX(-2px)' },
            duration: 100,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  // === BRUSHABLE/ZOOMABLE CHARTS ===
  brushableScatterplot: {
    id: 'brushable-scatterplot',
    title: 'Brushable Scatterplot',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(200)
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'x', method: 'extent' }, range: [50, 550], nice: true },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'y', method: 'extent' }, range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          color: { field: 'category', scale: 'color' },
          size: { value: 4 }
        }
      }
    ],
    behaviors: [
      {
        type: 'brush',
        target: 'svg',
        handlers: {
          brush: { action: 'selectPoints' }
        }
      }
    ]
  },

  zoomableAreaChart: {
    id: 'zoomable-area-chart',
    title: 'Zoomable Area Chart',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(200)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'area',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          fill: { value: 'steelblue' },
          opacity: { value: 0.7 }
        }
      }
    ],
    behaviors: [
      {
        type: 'zoom',
        target: 'svg',
        params: { scaleExtent: [1, 10] },
        handlers: {
          zoom: { action: 'rescaleAxes' }
        }
      }
    ]
  },

  // === SPECIALIZED STATISTICAL CHARTS ===
  kernelDensityEstimation: {
    id: 'kernel-density-estimation',
    title: 'Kernel Density Estimation',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 1000 }, () => ({ value: Math.random() * 100 }))
      },
      transforms: [
        { type: 'kde', params: { field: 'value', bandwidth: 5 } }
      ],
      fields: [
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'density', type: 'quantitative', accessor: 'density' }
      ]
    },
    space: { width: 600, height: 300 },
    scales: {
      x: { type: 'linear', range: [50, 550] },
      y: { type: 'linear', range: [250, 50] }
    },
    layers: [
      {
        id: 'curve',
        mark: { type: 'area', generator: { type: 'area', curve: 'curveBasis' } },
        encoding: {
          x: { field: 'value', scale: 'x' },
          y: { field: 'density', scale: 'y' },
          fill: { value: 'steelblue' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  normalQuantilePlot: {
    id: 'normal-quantile-plot',
    title: 'Normal Quantile Plot',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          sample: Math.random() * 100,
          theoretical: i / 99
        }))
      },
      transforms: [
        { type: 'quantile', params: { field: 'sample', distribution: 'normal' } }
      ],
      fields: [
        { name: 'theoretical', type: 'quantitative', accessor: 'theoretical' },
        { name: 'sample', type: 'quantitative', accessor: 'sample' }
      ]
    },
    space: { width: 400, height: 400 },
    scales: {
      x: { type: 'linear', range: [50, 350], nice: true },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'theoretical', scale: 'x' },
          y: { field: 'sample', scale: 'y' },
          size: { value: 3 },
          fill: { value: 'steelblue' }
        }
      }
    ]
  },

  // === ADVANCED VISUALIZATIONS ===
  bivariateChoropeth: {
    id: 'bivariate-choropleth',
    title: 'Bivariate Choropleth',
    data: {
      source: {
        type: 'inline',
        data: generateGeographicData().map(d => ({ ...d, metric2: Math.random() * 100 }))
      },
      fields: [
        { name: 'state', type: 'nominal', accessor: 'state' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'metric2', type: 'quantitative', accessor: 'metric2' },
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {
      color: { type: 'bivariate', schemes: ['Blues', 'Reds'], fields: ['value', 'metric2'] }
    },
    layers: [
      {
        id: 'regions',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { field: ['value', 'metric2'], scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  hertzsprungRussell: {
    id: 'hertzsprung-russell',
    title: 'Hertzsprung-Russell Diagram',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 1000 }, () => ({
          temperature: Math.random() * 30000 + 3000,
          luminosity: Math.random() * 10000 + 0.1,
          color: Math.random() * 2 - 0.5,
          magnitude: Math.random() * 15 - 5
        }))
      },
      fields: [
        { name: 'temperature', type: 'quantitative', accessor: 'temperature' },
        { name: 'luminosity', type: 'quantitative', accessor: 'luminosity' },
        { name: 'color', type: 'quantitative', accessor: 'color' },
        { name: 'magnitude', type: 'quantitative', accessor: 'magnitude' }
      ]
    },
    space: { width: 600, height: 600 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'color', method: 'extent' }, range: [50, 550], reverse: true },
      y: { type: 'log', domainFrom: { data: 'main', field: 'luminosity', method: 'extent' }, range: [550, 50] },
      color: { type: 'sequential', scheme: 'Plasma' }
    },
    layers: [
      {
        id: 'stars',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'color', scale: 'x' },
          y: { field: 'luminosity', scale: 'y' },
          r: { value: 1 },
          fill: { field: 'temperature', scale: 'color' }
        }
      }
    ]
  },

  globalTemperatureTrends: {
    id: 'global-temperature-trends',
    title: 'Global Temperature Trends',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          year: 1920 + i,
          temperature: Math.random() * 2 - 1 + Math.sin(i * 0.1) * 0.5,
          anomaly: Math.random() * 1.5 - 0.75
        }))
      },
      fields: [
        { name: 'year', type: 'temporal', accessor: 'year' },
        { name: 'temperature', type: 'quantitative', accessor: 'temperature' },
        { name: 'anomaly', type: 'quantitative', accessor: 'anomaly' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'year', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'temperature', method: 'extent' }, range: [350, 50], nice: true },
      color: { type: 'diverging', scheme: 'RdBu', domainFrom: { data: 'main', field: 'temperature', method: 'extent' } }
    },
    layers: [
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'year', scale: 'x' },
          y: { field: 'temperature', scale: 'y' },
          fill: { field: 'temperature', scale: 'color' },
          size: { value: 4 }
        }
      }
    ]
  },

  // === FINANCIAL CHARTS ===
  movingAverage: {
    id: 'moving-average',
    title: 'Moving Average Chart',
    data: {
      source: {
        type: 'inline',
        data: generateStockData(['STOCK'], 100)
      },
      transforms: [
        { type: 'movingAverage', params: { field: 'price', window: 10 } }
      ],
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'price', type: 'quantitative', accessor: 'price' },
        { name: 'ma', type: 'quantitative', accessor: 'movingAverage' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'price',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'price', scale: 'y' },
          stroke: { value: 'lightgray' }
        }
      },
      {
        id: 'average',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'ma', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  changeLineChart: {
    id: 'change-line-chart',
    title: 'Change Line Chart',
    data: {
      source: {
        type: 'inline',
        data: generateStockData(['STOCK'], 100).map((d, i) => ({
          ...d,
          change: i === 0 ? 0 : (d.price - generateStockData(['STOCK'], 100)[0].price) / generateStockData(['STOCK'], 100)[0].price
        }))
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'change', type: 'quantitative', accessor: 'change' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'change', method: 'extent' }, range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'change', scale: 'y' },
          stroke: { value: 'steelblue' }
        }
      }
    ]
  },

  indexChart: {
    id: 'index-chart',
    title: 'Index Chart',
    data: {
      source: {
        type: 'inline',
        data: generateStockData(['AAPL', 'GOOGL', 'MSFT'], 100)
      },
      transforms: [
        { type: 'normalize', params: { field: 'price', baseDate: new Date(2023, 0, 1) } }
      ],
      fields: [
        { name: 'symbol', type: 'nominal', accessor: 'symbol' },
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'normalized', type: 'quantitative', accessor: 'normalized' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'lines',
        mark: { type: 'line', generator: { type: 'line' }, groupBy: ['symbol'] },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'normalized', scale: 'y' },
          stroke: { field: 'symbol', scale: 'color' }
        }
      }
    ]
  },

  // === COMPLEX LAYOUTS ===
  cascadedTreemap: {
    id: 'cascaded-treemap',
    title: 'Cascaded Treemap',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'treemap', params: { size: [700, 350], padding: 3 } },
        { type: 'cascade', params: { offset: 3 } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'sequential', scheme: 'Magma' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  nestedTreemap: {
    id: 'nested-treemap',
    title: 'Nested Treemap',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'treemap', params: { size: [700, 350], padding: 1, round: true } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'sequential', scheme: 'Viridis' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'depth', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  // === INTERACTIVE CHARTS ===
  connectedScatterplot: {
    id: 'connected-scatterplot',
    title: 'Connected Scatterplot',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 50 }, (_, i) => ({
          x: Math.random() * 100,
          y: Math.random() * 100,
          time: i,
          category: 'Series A'
        }))
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'time', type: 'quantitative', accessor: 'time' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'x', method: 'extent' }, range: [50, 550], nice: true },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'y', method: 'extent' }, range: [350, 50], nice: true },
      color: { type: 'sequential', scheme: 'Viridis' }
    },
    layers: [
      {
        id: 'path',
        mark: { type: 'line', generator: { type: 'line', curve: 'curveCardinal' } },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 2 }
        }
      },
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          fill: { field: 'time', scale: 'color' },
          size: { value: 4 }
        }
      }
    ]
  },

  lineWithTooltip: {
    id: 'line-with-tooltip',
    title: 'Line Chart with Tooltip',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(100)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50], nice: true }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 2 }
        }
      }
    ],
    behaviors: [
      {
        type: 'hover',
        target: '.line path',
        handlers: {
          mouseover: { action: 'showTooltip' },
          mousemove: { action: 'updateTooltip' },
          mouseout: { action: 'hideTooltip' }
        }
      }
    ]
  },

  // === ADVANCED NETWORK LAYOUTS ===
  disjointForceDirectedGraph: {
    id: 'disjoint-force-directed-graph',
    title: 'Disjoint Force-Directed Graph',
    data: {
      source: {
        type: 'inline',
        data: {
          nodes: Array.from({ length: 30 }, (_, i) => ({
            id: `node-${i}`,
            group: Math.floor(i / 10),
            component: Math.floor(i / 10)
          })),
          links: Array.from({ length: 25 }, (_, i) => ({
            source: `node-${Math.floor(Math.random() * 30)}`,
            target: `node-${Math.floor(Math.random() * 30)}`,
            value: Math.random()
          }))
        }
      },
      transforms: [
        { type: 'force', params: { forces: { link: { distance: 30 }, manyBody: { strength: -100 }, center: { x: 400, y: 300 } } } }
      ],
      fields: [
        { name: 'id', type: 'nominal', accessor: 'id' },
        { name: 'group', type: 'nominal', accessor: 'group' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        data: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.x' },
          y: { field: 'source.y' },
          x2: { field: 'target.x' },
          y2: { field: 'target.y' },
          stroke: { value: '#999' },
          opacity: { value: 0.6 }
        }
      },
      {
        id: 'nodes',
        data: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          r: { value: 5 },
          fill: { field: 'group', scale: 'color' }
        }
      }
    ]
  },

  forceDirectedTree: {
    id: 'force-directed-tree',
    title: 'Force-Directed Tree',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(3, 4)
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'force', params: { forces: { link: { distance: 50 }, manyBody: { strength: -50 }, center: { x: 400, y: 300 } } } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        data: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.x' },
          y: { field: 'source.y' },
          x2: { field: 'target.x' },
          y2: { field: 'target.y' },
          stroke: { value: '#999' }
        }
      },
      {
        id: 'nodes',
        data: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          r: { value: 4 },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  mobilePatentSuits: {
    id: 'mobile-patent-suits',
    title: 'Mobile Patent Suits',
    data: {
      source: {
        type: 'inline',
        data: {
          nodes: ['Apple', 'Google', 'Microsoft', 'Samsung', 'HTC', 'Motorola'].map(name => ({ id: name })),
          links: [
            { source: 'Apple', target: 'Samsung', type: 'licensing' },
            { source: 'Apple', target: 'HTC', type: 'resolved' },
            { source: 'Google', target: 'Microsoft', type: 'licensing' },
            { source: 'Samsung', target: 'Motorola', type: 'resolved' }
          ]
        }
      },
      transforms: [
        { type: 'force', params: { forces: { link: { distance: 100 }, manyBody: { strength: -400 }, center: { x: 400, y: 300 } } } }
      ],
      fields: [
        { name: 'id', type: 'nominal', accessor: 'id' },
        { name: 'type', type: 'nominal', accessor: 'type' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        data: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.x' },
          y: { field: 'source.y' },
          x2: { field: 'target.x' },
          y2: { field: 'target.y' },
          stroke: { field: 'type', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      },
      {
        id: 'nodes',
        data: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          r: { value: 8 },
          fill: { value: 'white' },
          stroke: { value: 'black' }
        }
      }
    ]
  },

  temporalForceDirectedGraph: {
    id: 'temporal-force-directed-graph',
    title: 'Temporal Force-Directed Graph',
    data: {
      source: {
        type: 'inline',
        data: {
          nodes: Array.from({ length: 20 }, (_, i) => ({
            id: `node-${i}`,
            group: Math.floor(i / 5),
            timestamp: new Date(2023, 0, Math.floor(i / 2) + 1)
          })),
          links: Array.from({ length: 15 }, (_, i) => ({
            source: `node-${Math.floor(Math.random() * 20)}`,
            target: `node-${Math.floor(Math.random() * 20)}`,
            timestamp: new Date(2023, 0, Math.floor(i / 2) + 1),
            value: Math.random()
          }))
        }
      },
      transforms: [
        { type: 'force', params: { forces: { link: { distance: 50 }, manyBody: { strength: -200 }, center: { x: 400, y: 300 } } } }
      ],
      fields: [
        { name: 'id', type: 'nominal', accessor: 'id' },
        { name: 'group', type: 'nominal', accessor: 'group' },
        { name: 'timestamp', type: 'temporal', accessor: 'timestamp' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' },
      time: { type: 'time', domainFrom: { data: 'main', field: 'timestamp', method: 'extent' } }
    },
    layers: [
      {
        id: 'links',
        data: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.x' },
          y: { field: 'source.y' },
          x2: { field: 'target.x' },
          y2: { field: 'target.y' },
          stroke: { value: '#999' },
          opacity: { value: 0.6 }
        }
      },
      {
        id: 'nodes',
        data: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          r: { value: 5 },
          fill: { field: 'group', scale: 'color' }
        }
      }
    ]
  },

  // === GEOGRAPHIC ADVANCED ===
  tissotIndicatrix: {
    id: 'tissot-indicatrix',
    title: 'Tissot Indicatrix',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => {
          const lon = (i % 10) * 36 - 180;
          const lat = Math.floor(i / 10) * 18 - 90;
          return { lon, lat, radius: 10 };
        })
      },
      fields: [
        { name: 'lon', type: 'quantitative', accessor: 'lon' },
        { name: 'lat', type: 'quantitative', accessor: 'lat' },
        { name: 'radius', type: 'quantitative', accessor: 'radius' }
      ]
    },
    space: { 
      width: 800, 
      height: 400,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'naturalEarth1', scale: 150, translate: [400, 200] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'circles',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'lon', transform: [{ type: 'projection' }] },
          y: { field: 'lat', transform: [{ type: 'projection' }] },
          r: { field: 'radius' },
          fill: { value: 'red' },
          opacity: { value: 0.5 }
        }
      }
    ]
  },

  graticuleLabels: {
    id: 'graticule-labels',
    title: 'Graticule with Labels',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: []
    },
    space: { 
      width: 600, 
      height: 400,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'stereographic', scale: 200, translate: [300, 200] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'graticule',
        mark: { type: 'geoshape' },
        encoding: {
          stroke: { value: '#ccc' },
          fill: { value: 'none' }
        }
      }
    ]
  },

  // === SPECIALIZED STATISTICAL ===
  inequalityInAmericanCities: {
    id: 'inequality-american-cities',
    title: 'Inequality in American Cities',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 50 }, (_, i) => ({
          city: `City ${i}`,
          population1980: Math.random() * 1000000 + 100000,
          population2015: Math.random() * 1500000 + 150000,
          inequality1980: Math.random() * 10 + 5,
          inequality2015: Math.random() * 15 + 5
        }))
      },
      fields: [
        { name: 'city', type: 'nominal', accessor: 'city' },
        { name: 'population1980', type: 'quantitative', accessor: 'population1980' },
        { name: 'population2015', type: 'quantitative', accessor: 'population2015' },
        { name: 'inequality1980', type: 'quantitative', accessor: 'inequality1980' },
        { name: 'inequality2015', type: 'quantitative', accessor: 'inequality2015' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'log', domainFrom: { data: 'main', field: 'population2015', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'inequality2015', method: 'extent' }, range: [550, 50] }
    },
    layers: [
      {
        id: 'arrows',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'population1980', scale: 'x' },
          y: { field: 'inequality1980', scale: 'y' },
          x2: { field: 'population2015', scale: 'x' },
          y2: { field: 'inequality2015', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 1.5 }
        }
      }
    ]
  },

  cancerSurvivalRates: {
    id: 'cancer-survival-rates',
    title: 'Cancer Survival Rates',
    data: {
      source: {
        type: 'inline',
        data: [
          { cancer: 'Breast', year5: 89, year10: 83, year20: 78 },
          { cancer: 'Prostate', year5: 98, year10: 95, year20: 91 },
          { cancer: 'Lung', year5: 18, year10: 13, year20: 10 },
          { cancer: 'Colorectal', year5: 65, year10: 58, year20: 55 },
          { cancer: 'Melanoma', year5: 92, year10: 89, year20: 86 }
        ]
      },
      fields: [
        { name: 'cancer', type: 'nominal', accessor: 'cancer' },
        { name: 'year5', type: 'quantitative', accessor: 'year5' },
        { name: 'year10', type: 'quantitative', accessor: 'year10' },
        { name: 'year20', type: 'quantitative', accessor: 'year20' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'point', domain: ['5 Year', '10 Year', '20 Year'], range: [100, 500] },
      y: { type: 'linear', range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'lines',
        mark: { type: 'line', groupBy: ['cancer'] },
        encoding: {
          stroke: { field: 'cancer', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  // === SPECIALIZED LAYOUTS ===
  parallelSets: {
    id: 'parallel-sets',
    title: 'Parallel Sets',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, () => ({
          class: Math.random() > 0.5 ? 'First' : 'Second',
          gender: Math.random() > 0.5 ? 'Male' : 'Female',
          age: Math.random() > 0.5 ? 'Adult' : 'Child',
          survived: Math.random() > 0.3 ? 'Yes' : 'No'
        }))
      },
      transforms: [
        { type: 'sankey', params: { dimensions: ['class', 'gender', 'age', 'survived'] } }
      ],
      fields: [
        { name: 'class', type: 'nominal', accessor: 'class' },
        { name: 'gender', type: 'nominal', accessor: 'gender' },
        { name: 'age', type: 'nominal', accessor: 'age' },
        { name: 'survived', type: 'nominal', accessor: 'survived' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'flows',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { field: 'survived', scale: 'color' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  // === GEOGRAPHIC SPECIALIZED ===
  antimeridianCutting: {
    id: 'antimeridian-cutting',
    title: 'Antimeridian Cutting',
    data: {
      source: {
        type: 'inline',
        data: generateGeographicData()
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 400,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'naturalEarth1', scale: 150, translate: [400, 200] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'land',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#ccc' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  clippedMapTiles: {
    id: 'clipped-map-tiles',
    title: 'Clipped Map Tiles',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: []
    },
    space: { 
      width: 800, 
      height: 600,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'mercator', scale: 200, translate: [400, 300] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'tiles',
        mark: { type: 'image' },
        encoding: {
          href: { field: 'url' },
          x: { field: 'x' },
          y: { field: 'y' },
          width: { field: 'width' },
          height: { field: 'height' }
        }
      }
    ]
  },

  // === ADVANCED INTERACTIONS ===
  panableChart: {
    id: 'panable-chart',
    title: 'Panable Chart',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(500)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [0, 2400] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50] }
    },
    layers: [
      {
        id: 'area',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          fill: { value: 'steelblue' }
        }
      }
    ],
    behaviors: [
      {
        type: 'pan',
        target: 'svg',
        handlers: {
          pan: { action: 'translateX' }
        }
      }
    ]
  },

  scatterplotTour: {
    id: 'scatterplot-tour',
    title: 'Scatterplot Tour',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(200).map(d => ({
          ...d,
          z: Math.random() * 50,
          w: Math.random() * 30
        }))
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'z', type: 'quantitative', accessor: 'z' },
        { name: 'w', type: 'quantitative', accessor: 'w' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', range: [50, 550], nice: true },
      y: { type: 'linear', range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          color: { field: 'category', scale: 'color' },
          size: { value: 3 }
        }
      }
    ],
    behaviors: [
      {
        type: 'zoom',
        target: 'svg',
        params: { scaleExtent: [1, 20] }
      }
    ]
  },

  smoothZooming: {
    id: 'smooth-zooming',
    title: 'Smooth Zooming',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(100)
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'x', method: 'extent' }, range: [50, 550] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'y', method: 'extent' }, range: [350, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          color: { field: 'category', scale: 'color' },
          size: { value: 5 }
        }
      }
    ],
    behaviors: [
      {
        type: 'zoom',
        target: 'svg',
        params: { 
          scaleExtent: [1, 50],
          interpolate: 'interpolateZoom'
        }
      }
    ]
  },

  // === SPECIALIZED CHARTS ===
  mareysTrains: {
    id: 'mareys-trains',
    title: "Marey's Train Schedule",
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 20 }, (_, i) => ({
          train: `Train ${i}`,
          departure: new Date(2023, 0, 1, 6 + Math.floor(Math.random() * 12)),
          arrival: new Date(2023, 0, 1, 8 + Math.floor(Math.random() * 14)),
          stations: Array.from({ length: 5 }, (_, j) => ({
            station: `Station ${j}`,
            time: new Date(2023, 0, 1, 6 + j * 2 + Math.random()),
            distance: j * 50
          }))
        }))
      },
      fields: [
        { name: 'train', type: 'nominal', accessor: 'train' },
        { name: 'time', type: 'temporal', accessor: 'time' },
        { name: 'distance', type: 'quantitative', accessor: 'distance' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'linear', range: [50, 750] },
      y: { type: 'time', range: [50, 550] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'routes',
        mark: { type: 'line', groupBy: ['train'] },
        encoding: {
          x: { field: 'distance', scale: 'x' },
          y: { field: 'time', scale: 'y' },
          stroke: { field: 'train', scale: 'color' }
        }
      }
    ]
  },

  newZealandTourists: {
    id: 'new-zealand-tourists',
    title: 'New Zealand Tourists 1921-2018',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 98 }, (_, i) => ({
          year: 1921 + i,
          visitors: Math.floor(Math.random() * 1000000) + 50000
        }))
      },
      fields: [
        { name: 'year', type: 'temporal', accessor: 'year' },
        { name: 'visitors', type: 'quantitative', accessor: 'visitors' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'year', method: 'extent' }, range: [50, 750] },
      y: { type: 'log', domainFrom: { data: 'main', field: 'visitors', method: 'extent' }, range: [350, 50] }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'year', scale: 'x' },
          y: { field: 'visitors', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  icelandicPopulation: {
    id: 'icelandic-population',
    title: 'Icelandic Population by Age 1841-2019',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 179 }, (_, i) => 
          Array.from({ length: 100 }, (_, age) => ({
            year: 1841 + i,
            age,
            population: Math.floor(Math.random() * 1000) + 100,
            gender: Math.random() > 0.5 ? 'Male' : 'Female'
          }))
        ).flat()
      },
      fields: [
        { name: 'year', type: 'temporal', accessor: 'year' },
        { name: 'age', type: 'quantitative', accessor: 'age' },
        { name: 'population', type: 'quantitative', accessor: 'population' },
        { name: 'gender', type: 'nominal', accessor: 'gender' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'age', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'population', method: 'extent' }, range: [550, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'age', scale: 'x' },
          y: { field: 'population', scale: 'y' },
          width: { value: 8 },
          height: { field: 'population', scale: 'y', transform: [{ type: 'offset', params: { offset: 550, operation: 'subtract' } }] },
          fill: { field: 'gender', scale: 'color' }
        }
      }
    ]
  },

  // === REVENUE AND BUSINESS CHARTS ===
  revenueByMusicFormat: {
    id: 'revenue-by-music-format',
    title: 'Revenue by Music Format 1973-2018',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 46 }, (_, i) => ({
          year: 1973 + i,
          vinyl: Math.random() * 1000 + 100,
          cd: Math.random() * 2000 + 500,
          digital: Math.random() * 1500 + 200,
          streaming: Math.random() * 3000 + 1000
        }))
      },
      transforms: [
        { type: 'stack', params: { keys: ['vinyl', 'cd', 'digital', 'streaming'] } }
      ],
      fields: [
        { name: 'year', type: 'temporal', accessor: 'year' },
        { name: 'format', type: 'nominal', accessor: 'format' },
        { name: 'revenue', type: 'quantitative', accessor: 'revenue' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'year', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50], nice: true },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'areas',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'year', scale: 'x' },
          y0: { field: 'y0', scale: 'y' },
          y1: { field: 'y1', scale: 'y' },
          fill: { field: 'format', scale: 'color' }
        }
      }
    ]
  },

  // === ASTRONOMICAL CHARTS ===
  starMap: {
    id: 'star-map',
    title: 'Star Map',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 1000 }, (_, i) => ({
          ra: Math.random() * 360,
          dec: (Math.random() - 0.5) * 180,
          magnitude: Math.random() * 6,
          color: Math.random() * 2 - 1
        }))
      },
      fields: [
        { name: 'ra', type: 'quantitative', accessor: 'ra' },
        { name: 'dec', type: 'quantitative', accessor: 'dec' },
        { name: 'magnitude', type: 'quantitative', accessor: 'magnitude' },
        { name: 'color', type: 'quantitative', accessor: 'color' }
      ]
    },
    space: { 
      width: 600, 
      height: 600,
      coordinates: [{
        id: 'celestial',
        type: 'polar',
        origin: [300, 300]
      }]
    },
    scales: {
      angle: { type: 'linear', domainFrom: { data: 'main', field: 'ra', method: 'extent' }, range: [0, 2 * Math.PI] },
      radius: { type: 'linear', domainFrom: { data: 'main', field: 'dec', method: 'extent' }, range: [0, 250] },
      size: { type: 'linear', domainFrom: { data: 'main', field: 'magnitude', method: 'extent' }, range: [0.5, 3], reverse: true },
      color: { type: 'sequential', scheme: 'Plasma' }
    },
    layers: [
      {
        id: 'stars',
        mark: { type: 'circle' },
        encoding: {
          r: { field: 'magnitude', scale: 'size' },
          fill: { field: 'color', scale: 'color' }
        }
      }
    ]
  },

  solarPath: {
    id: 'solar-path',
    title: 'Solar Path',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 365 }, (_, i) => {
          const day = i + 1;
          const declination = 23.45 * Math.sin(2 * Math.PI * (284 + day) / 365);
          return {
            day,
            declination,
            sunrise: 6 + Math.sin(2 * Math.PI * day / 365) * 2,
            sunset: 18 + Math.sin(2 * Math.PI * day / 365) * 2
          };
        })
      },
      fields: [
        { name: 'day', type: 'quantitative', accessor: 'day' },
        { name: 'declination', type: 'quantitative', accessor: 'declination' },
        { name: 'sunrise', type: 'quantitative', accessor: 'sunrise' },
        { name: 'sunset', type: 'quantitative', accessor: 'sunset' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'day', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50] }
    },
    layers: [
      {
        id: 'path',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'day', scale: 'x' },
          y: { field: 'declination', scale: 'y' },
          stroke: { value: 'orange' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  solarTerminator: {
    id: 'solar-terminator',
    title: 'Solar Terminator',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: []
    },
    space: { 
      width: 800, 
      height: 400,
      coordinates: [{
        id: 'globe',
        type: 'geographic',
        projection: { type: 'orthographic', scale: 200, translate: [400, 200] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'day',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#87CEEB' }
        }
      },
      {
        id: 'night',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: 'rgba(0,0,0,0.3)' }
        }
      }
    ]
  },

  // === SPECIALIZED VISUALIZATIONS ===
  vectorField: {
    id: 'vector-field',
    title: 'Vector Field',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 400 }, (_, i) => {
          const x = (i % 20) * 2;
          const y = Math.floor(i / 20) * 2;
          return {
            x,
            y,
            dx: Math.sin(x * 0.1) * 5,
            dy: Math.cos(y * 0.1) * 5,
            magnitude: Math.sqrt(Math.sin(x * 0.1) ** 2 + Math.cos(y * 0.1) ** 2)
          };
        })
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'dx', type: 'quantitative', accessor: 'dx' },
        { name: 'dy', type: 'quantitative', accessor: 'dy' },
        { name: 'magnitude', type: 'quantitative', accessor: 'magnitude' }
      ]
    },
    space: { width: 600, height: 600 },
    scales: {
      x: { type: 'linear', range: [50, 550] },
      y: { type: 'linear', range: [550, 50] },
      color: { type: 'sequential', scheme: 'Viridis' }
    },
    layers: [
      {
        id: 'vectors',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          x2: { field: 'x', transform: [{ type: 'offset', params: { offset: 'dx' } }], scale: 'x' },
          y2: { field: 'y', transform: [{ type: 'offset', params: { offset: 'dy' } }], scale: 'y' },
          stroke: { field: 'magnitude', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  // === THRESHOLD AND GRADIENT CHARTS ===
  thresholdEncoding: {
    id: 'threshold-encoding',
    title: 'Threshold Encoding',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(100).map(d => ({ ...d, threshold: 50 }))
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'threshold', type: 'quantitative', accessor: 'threshold' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50] },
      color: { type: 'threshold', domain: [50], range: ['red', 'blue'] }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          stroke: { field: 'value', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  gradientEncoding: {
    id: 'gradient-encoding',
    title: 'Gradient Encoding',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(100)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50] },
      color: { type: 'sequential', scheme: 'Turbo' }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          stroke: { field: 'value', scale: 'color' },
          strokeWidth: { value: 3 }
        }
      }
    ]
  },

  variableColorLine: {
    id: 'variable-color-line',
    title: 'Variable Color Line',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(100).map(d => ({
          ...d,
          condition: Math.random() > 0.5 ? 'Good' : 'Bad'
        }))
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'condition', type: 'nominal', accessor: 'condition' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50] },
      color: { type: 'ordinal', domain: ['Good', 'Bad'], range: ['green', 'red'] }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          stroke: { field: 'condition', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  // === SPECIALIZED GEOGRAPHIC ===
  usAirportsVoronoi: {
    id: 'us-airports-voronoi',
    title: 'US Airports Voronoi',
    data: {
      source: {
        type: 'inline',
        data: [
          { name: 'JFK', lat: 40.6413, lon: -73.7781, city: 'New York' },
          { name: 'LAX', lat: 34.0522, lon: -118.2437, city: 'Los Angeles' },
          { name: 'ORD', lat: 41.9742, lon: -87.9073, city: 'Chicago' },
          { name: 'DFW', lat: 32.8998, lon: -97.0403, city: 'Dallas' },
          { name: 'ATL', lat: 33.6407, lon: -84.4277, city: 'Atlanta' }
        ]
      },
      transforms: [
        { type: 'voronoi', params: { x: 'lon', y: 'lat' } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'name' },
        { name: 'lat', type: 'quantitative', accessor: 'lat' },
        { name: 'lon', type: 'quantitative', accessor: 'lon' },
        { name: 'city', type: 'nominal', accessor: 'city' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'voronoi',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { value: 'none' },
          stroke: { value: 'red' }
        }
      },
      {
        id: 'airports',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'lon', transform: [{ type: 'projection' }] },
          y: { field: 'lat', transform: [{ type: 'projection' }] },
          r: { value: 3 },
          fill: { value: 'black' }
        }
      }
    ]
  },

  worldAirportsVoronoi: {
    id: 'world-airports-voronoi',
    title: 'World Airports Voronoi',
    data: {
      source: {
        type: 'inline',
        data: [
          { name: 'JFK', lat: 40.6413, lon: -73.7781, city: 'New York' },
          { name: 'LHR', lat: 51.4700, lon: -0.4543, city: 'London' },
          { name: 'NRT', lat: 35.7720, lon: 140.3929, city: 'Tokyo' },
          { name: 'CDG', lat: 49.0097, lon: 2.5479, city: 'Paris' },
          { name: 'DXB', lat: 25.2532, lon: 55.3657, city: 'Dubai' }
        ]
      },
      transforms: [
        { type: 'voronoi', params: { x: 'lon', y: 'lat' } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'name' },
        { name: 'lat', type: 'quantitative', accessor: 'lat' },
        { name: 'lon', type: 'quantitative', accessor: 'lon' },
        { name: 'city', type: 'nominal', accessor: 'city' }
      ]
    },
    space: { 
      width: 800, 
      height: 400,
      coordinates: [{
        id: 'world',
        type: 'geographic',
        projection: { type: 'naturalEarth1', scale: 150, translate: [400, 200] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'voronoi',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { value: 'none' },
          stroke: { value: 'red' }
        }
      }
    ]
  },

  voronoiLabels: {
    id: 'voronoi-labels',
    title: 'Voronoi with Labels',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(50)
      },
      transforms: [
        { type: 'voronoi', params: { x: 'x', y: 'y' } }
      ],
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'id', type: 'nominal', accessor: 'id' }
      ]
    },
    space: { width: 600, height: 400 },
    scales: {
      x: { type: 'linear', range: [50, 550] },
      y: { type: 'linear', range: [350, 50] }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { value: 'none' },
          stroke: { value: '#ccc' }
        }
      },
      {
        id: 'points',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          r: { value: 2 },
          fill: { value: 'black' }
        }
      }
    ]
  },

  // === BUSINESS GROWTH CHARTS ===
  walmartsGrowth: {
    id: 'walmarts-growth',
    title: 'Walmart Store Growth',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          date: new Date(1970 + Math.floor(i / 2), (i % 2) * 6, 1),
          lat: 25 + Math.random() * 25,
          lon: -125 + Math.random() * 50,
          storeId: i
        }))
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'lat', type: 'quantitative', accessor: 'lat' },
        { name: 'lon', type: 'quantitative', accessor: 'lon' },
        { name: 'storeId', type: 'nominal', accessor: 'storeId' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {
      time: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' } }
    },
    layers: [
      {
        id: 'stores',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'lon', transform: [{ type: 'projection' }] },
          y: { field: 'lat', transform: [{ type: 'projection' }] },
          r: { value: 3 },
          fill: { value: 'blue' }
        }
      }
    ],
    animations: [
      {
        trigger: 'load',
        sequence: [
          {
            target: '.stores circle',
            properties: { r: 0 },
            duration: 0
          },
          {
            target: '.stores circle',
            properties: { r: 3 },
            duration: 100,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  // === IMPACT VISUALIZATIONS ===
  impactOfVaccines: {
    id: 'impact-of-vaccines',
    title: 'The Impact of Vaccines',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 50 }, (_, i) => 
          Array.from({ length: 50 }, (_, j) => ({
            state: `State ${i}`,
            year: 1950 + j,
            cases: Math.random() * 1000 * (j < 25 ? 1 : 0.1)
          }))
        ).flat()
      },
      fields: [
        { name: 'state', type: 'nominal', accessor: 'state' },
        { name: 'year', type: 'temporal', accessor: 'year' },
        { name: 'cases', type: 'quantitative', accessor: 'cases' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'year', method: 'extent' }, range: [50, 750] },
      y: { type: 'band', domainFrom: { data: 'main', field: 'state', method: 'values' }, range: [50, 550] },
      color: { type: 'sequential', scheme: 'Reds' }
    },
    layers: [
      {
        id: 'heatmap',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'year', scale: 'x' },
          y: { field: 'state', scale: 'y' },
          width: { value: 15 },
          height: { value: 10 },
          fill: { field: 'cases', scale: 'color' }
        }
      }
    ]
  },

  seaIceExtent: {
    id: 'sea-ice-extent',
    title: 'Sea Ice Extent 1978-2017',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 40 }, (_, i) => 
          Array.from({ length: 365 }, (_, j) => ({
            year: 1978 + i,
            day: j + 1,
            extent: Math.random() * 5 + 10 + Math.sin(j * 2 * Math.PI / 365) * 3
          }))
        ).flat()
      },
      fields: [
        { name: 'year', type: 'temporal', accessor: 'year' },
        { name: 'day', type: 'quantitative', accessor: 'day' },
        { name: 'extent', type: 'quantitative', accessor: 'extent' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'linear', domainFrom: { data: 'main', field: 'day', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'extent', method: 'extent' }, range: [550, 50] },
      color: { type: 'sequential', scheme: 'Spectral' }
    },
    layers: [
      {
        id: 'lines',
        mark: { type: 'line', generator: { type: 'line' }, groupBy: ['year'] },
        encoding: {
          x: { field: 'day', scale: 'x' },
          y: { field: 'extent', scale: 'y' },
          stroke: { field: 'year', scale: 'color' },
          opacity: { value: 0.7 }
        }
      }
    ]
  },

  // === ADVANCED LAYOUTS ===
  collapsibleTree: {
    id: 'collapsible-tree',
    title: 'Collapsible Tree',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'tree', params: { nodeSize: [10, 200] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'children', type: 'computed', accessor: 'children' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        mark: { type: 'line' },
        encoding: {
          x: { field: 'source.y' },
          y: { field: 'source.x' },
          x2: { field: 'target.y' },
          y2: { field: 'target.x' },
          stroke: { value: '#555' }
        }
      },
      {
        id: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'y' },
          y: { field: 'x' },
          r: { value: 4 },
          fill: { field: 'children', transform: [{ type: 'conditional', params: { test: 'd => d.children', trueValue: '#555', falseValue: '#999' } }] }
        }
      }
    ],
    behaviors: [
      {
        type: 'click',
        target: '.nodes circle',
        handlers: {
          click: { action: 'toggleChildren' }
        }
      }
    ]
  },

  treeOfLife: {
    id: 'tree-of-life',
    title: 'Tree of Life',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(5, 3)
      },
      transforms: [
        { type: 'hierarchy', params: {} },
        { type: 'cluster', params: { size: [2 * Math.PI, 250] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' }
      ]
    },
    space: { width: 600, height: 600, coordinates: [{ id: 'polar', type: 'polar', origin: [300, 300] }] },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'links',
        mark: { type: 'line' },
        encoding: {
          stroke: { value: '#999' }
        }
      },
      {
        id: 'nodes',
        mark: { type: 'circle' },
        encoding: {
          r: { value: 2 },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ]
  },

  // === SPECIALIZED INTERACTIONS ===
  brushableScatterplotMatrix: {
    id: 'brushable-scatterplot-matrix',
    title: 'Brushable Scatterplot Matrix',
    data: {
      source: {
        type: 'inline',
        data: generateScatterData(150).map(d => ({
          ...d,
          metric1: d.x,
          metric2: d.y,
          metric3: Math.random() * 100,
          metric4: Math.random() * 100
        }))
      },
      fields: [
        { name: 'metric1', type: 'quantitative', accessor: 'metric1' },
        { name: 'metric2', type: 'quantitative', accessor: 'metric2' },
        { name: 'metric3', type: 'quantitative', accessor: 'metric3' },
        { name: 'metric4', type: 'quantitative', accessor: 'metric4' },
        { name: 'category', type: 'nominal', accessor: 'category' }
      ]
    },
    space: { width: 600, height: 600 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'matrix',
        mark: { type: 'circle' },
        encoding: {
          color: { field: 'category', scale: 'color' },
          size: { value: 3 }
        }
      }
    ],
    behaviors: [
      {
        type: 'brush',
        target: '.matrix-cell',
        handlers: {
          brush: { action: 'highlightSelection' }
        }
      }
    ]
  },

  // === ZOOM CHARTS ===
  zoomToBoundingBox: {
    id: 'zoom-to-bounding-box',
    title: 'Zoom to Bounding Box',
    data: {
      source: {
        type: 'inline',
        data: generateGeographicData()
      },
      fields: [
        { name: 'state', type: 'nominal', accessor: 'state' },
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 500,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'albersUsa', scale: 1000, translate: [400, 250] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'states',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#444' },
          stroke: { value: 'white' }
        }
      }
    ],
    behaviors: [
      {
        type: 'click',
        target: '.states path',
        handlers: {
          click: { action: 'zoomToBounds' }
        }
      }
    ]
  },

  zoomableBarChart: {
    id: 'zoomable-bar-chart',
    title: 'Zoomable Bar Chart',
    data: {
      source: {
        type: 'inline',
        data: generateCategoricalData(Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)))
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 750], params: { padding: 0.1 } },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'max', transform: values => [0, Math.max(...values)] }, range: [350, 50] }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'category', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          width: { value: 20 },
          height: { field: 'value', scale: 'y', transform: [{ type: 'offset', params: { offset: 350, operation: 'subtract' } }] },
          fill: { value: 'steelblue' }
        }
      }
    ],
    behaviors: [
      {
        type: 'zoom',
        target: 'svg',
        params: { scaleExtent: [1, 8] }
      }
    ]
  },

  zoomableCirclePacking: {
    id: 'zoomable-circle-packing',
    title: 'Zoomable Circle Packing',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 4)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'pack', params: { size: [700, 350], padding: 3 } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'r', type: 'quantitative', accessor: 'r' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'linear', domain: [0, 5], range: ['hsl(152,80%,80%)', 'hsl(228,30%,40%)'] }
    },
    layers: [
      {
        id: 'circles',
        mark: { type: 'circle' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          r: { field: 'r' },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ],
    behaviors: [
      {
        type: 'click',
        target: '.circles circle',
        handlers: {
          click: { action: 'zoomToNode' }
        }
      }
    ]
  },

  zoomableIcicle: {
    id: 'zoomable-icicle',
    title: 'Zoomable Icicle',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'partition', params: { size: [700, 350] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'y0' },
          y: { field: 'x0' },
          width: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          height: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ],
    behaviors: [
      {
        type: 'click',
        target: '.cells rect',
        handlers: {
          click: { action: 'zoomToCell' }
        }
      }
    ]
  },

  zoomableSunburst: {
    id: 'zoomable-sunburst',
    title: 'Zoomable Sunburst',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'partition', params: { size: [2 * Math.PI, 200] } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 600, height: 600, coordinates: [{ id: 'polar', type: 'polar', origin: [300, 300] }] },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'arcs',
        mark: { type: 'arc', generator: { type: 'arc' } },
        encoding: {
          startAngle: { field: 'x0' },
          endAngle: { field: 'x1' },
          innerRadius: { field: 'y0' },
          outerRadius: { field: 'y1' },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ],
    behaviors: [
      {
        type: 'click',
        target: '.arcs path',
        handlers: {
          click: { action: 'zoomToArc' }
        }
      }
    ]
  },

  zoomableTreemap: {
    id: 'zoomable-treemap',
    title: 'Zoomable Treemap',
    data: {
      source: {
        type: 'inline',
        data: generateHierarchicalData(4, 3)
      },
      transforms: [
        { type: 'hierarchy', params: { value: 'value', sum: true } },
        { type: 'treemap', params: { size: [700, 350], tile: 'binary' } }
      ],
      fields: [
        { name: 'name', type: 'nominal', accessor: 'data.name' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'depth', type: 'quantitative', accessor: 'depth' },
        { name: 'x0', type: 'quantitative', accessor: 'x0' },
        { name: 'y0', type: 'quantitative', accessor: 'y0' },
        { name: 'x1', type: 'quantitative', accessor: 'x1' },
        { name: 'y1', type: 'quantitative', accessor: 'y1' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'cells',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'x0' },
          y: { field: 'y0' },
          width: { field: 'x1', transform: [{ type: 'offset', params: { offset: 'x0', operation: 'subtract' } }] },
          height: { field: 'y1', transform: [{ type: 'offset', params: { offset: 'y0', operation: 'subtract' } }] },
          fill: { field: 'depth', scale: 'color' }
        }
      }
    ],
    behaviors: [
      {
        type: 'click',
        target: '.cells rect',
        handlers: {
          click: { action: 'zoomToCell' }
        }
      }
    ]
  },

  // === ADVANCED STATISTICAL ===
  usPopulationByState: {
    id: 'us-population-by-state',
    title: 'US Population by State 1790-1990',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 50 }, (_, i) => 
          Array.from({ length: 21 }, (_, j) => ({
            state: `State ${i}`,
            year: 1790 + j * 10,
            population: Math.random() * 10000000 + 100000,
            region: ['Northeast', 'South', 'Midwest', 'West'][Math.floor(Math.random() * 4)]
          }))
        ).flat()
      },
      transforms: [
        { type: 'stack', params: { keys: 'state', groupBy: 'year' } }
      ],
      fields: [
        { name: 'state', type: 'nominal', accessor: 'state' },
        { name: 'year', type: 'temporal', accessor: 'year' },
        { name: 'population', type: 'quantitative', accessor: 'population' },
        { name: 'region', type: 'nominal', accessor: 'region' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'year', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [550, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'areas',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'year', scale: 'x' },
          y0: { field: 'y0', scale: 'y' },
          y1: { field: 'y1', scale: 'y' },
          fill: { field: 'region', scale: 'color' }
        }
      }
    ]
  },

  // === WORLD VISUALIZATIONS ===
  worldMap: {
    id: 'world-map',
    title: 'World Map',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 400,
      coordinates: [{
        id: 'world',
        type: 'geographic',
        projection: { type: 'naturalEarth1', scale: 150, translate: [400, 200] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'countries',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#ccc' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  worldChoropleth: {
    id: 'world-choropleth',
    title: 'World Choropleth',
    data: {
      source: {
        type: 'inline',
        data: [
          { country: 'United States', value: 75.2 },
          { country: 'China', value: 68.1 },
          { country: 'Japan', value: 82.3 },
          { country: 'Germany', value: 79.8 },
          { country: 'United Kingdom', value: 80.2 },
          { country: 'France', value: 81.5 },
          { country: 'India', value: 67.9 },
          { country: 'Brazil', value: 73.1 }
        ]
      },
      fields: [
        { name: 'country', type: 'nominal', accessor: 'country' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 400,
      coordinates: [{
        id: 'world',
        type: 'geographic',
        projection: { type: 'equalEarth', scale: 150, translate: [400, 200] }
      }]
    },
    scales: {
      color: { type: 'sequential', scheme: 'YlGnBu', domainFrom: { data: 'main', field: 'value', method: 'extent' } }
    },
    layers: [
      {
        id: 'countries',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  worldTour: {
    id: 'world-tour',
    title: 'World Tour',
    data: {
      source: {
        type: 'inline',
        data: [
          { country: 'United States', lat: 39.8283, lon: -98.5795 },
          { country: 'China', lat: 35.8617, lon: 104.1954 },
          { country: 'Japan', lat: 36.2048, lon: 138.2529 },
          { country: 'Germany', lat: 51.1657, lon: 10.4515 },
          { country: 'Brazil', lat: -14.2350, lon: -51.9253 }
        ]
      },
      fields: [
        { name: 'country', type: 'nominal', accessor: 'country' },
        { name: 'lat', type: 'quantitative', accessor: 'lat' },
        { name: 'lon', type: 'quantitative', accessor: 'lon' }
      ]
    },
    space: { 
      width: 600, 
      height: 600,
      coordinates: [{
        id: 'globe',
        type: 'geographic',
        projection: { type: 'orthographic', scale: 250, translate: [300, 300] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'countries',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#ccc' },
          stroke: { value: 'white' }
        }
      },
      {
        id: 'highlights',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: 'red' }
        }
      }
    ],
    animations: [
      {
        trigger: 'load',
        sequence: [
          {
            target: 'svg',
            properties: { transform: 'rotate(0,0,0)' },
            duration: 2000,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  // === PROJECTION COMPARISONS ===
  projectionComparison: {
    id: 'projection-comparison',
    title: 'Projection Comparison',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 800, 
      height: 600,
      coordinates: [
        { id: 'mercator', type: 'geographic', projection: { type: 'mercator', scale: 100, translate: [200, 150] } },
        { id: 'orthographic', type: 'geographic', projection: { type: 'orthographic', scale: 100, translate: [600, 150] } },
        { id: 'equalEarth', type: 'geographic', projection: { type: 'equalEarth', scale: 100, translate: [200, 450] } },
        { id: 'stereographic', type: 'geographic', projection: { type: 'stereographic', scale: 100, translate: [600, 450] } }
      ]
    },
    scales: {},
    layers: [
      {
        id: 'maps',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#ccc' },
          stroke: { value: 'white' }
        }
      }
    ]
  },

  projectionTransitions: {
    id: 'projection-transitions',
    title: 'Projection Transitions',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 600, 
      height: 400,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'orthographic', scale: 200, translate: [300, 200] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'land',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#000' },
          stroke: { value: 'white' }
        }
      }
    ],
    animations: [
      {
        trigger: 'load',
        sequence: [
          {
            target: 'svg',
            properties: { 'data-projection': 'orthographic' },
            duration: 0
          },
          {
            target: 'svg',
            properties: { 'data-projection': 'equirectangular' },
            duration: 2000,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  orthographicToEquirectangular: {
    id: 'orthographic-to-equirectangular',
    title: 'Orthographic to Equirectangular',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 600, 
      height: 300,
      coordinates: [{
        id: 'map',
        type: 'geographic',
        projection: { type: 'orthographic', scale: 150, translate: [300, 150] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'sphere',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: 'white' },
          stroke: { value: 'black' }
        }
      },
      {
        id: 'graticule',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: 'none' },
          stroke: { value: '#aaa' }
        }
      }
    ],
    animations: [
      {
        trigger: 'load',
        sequence: [
          {
            target: 'svg',
            properties: { 'data-projection-type': 'equirectangular' },
            duration: 3000,
            easing: 'easeCubic'
          }
        ]
      }
    ]
  },

  // === TILE MAPS ===
  rasterTiles: {
    id: 'raster-tiles',
    title: 'Raster Tiles',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 16 }, (_, i) => ({
          x: i % 4,
          y: Math.floor(i / 4),
          z: 2,
          url: `https://tile.openstreetmap.org/2/${i % 4}/${Math.floor(i / 4)}.png`
        }))
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'z', type: 'quantitative', accessor: 'z' },
        { name: 'url', type: 'nominal', accessor: 'url' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'linear', range: [0, 800] },
      y: { type: 'linear', range: [0, 600] }
    },
    layers: [
      {
        id: 'tiles',
        mark: { type: 'image' },
        encoding: {
          href: { field: 'url' },
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          width: { value: 200 },
          height: { value: 150 }
        }
      }
    ]
  },

  rasterVector: {
    id: 'raster-vector',
    title: 'Raster + Vector',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 16 }, (_, i) => ({
          x: i % 4,
          y: Math.floor(i / 4),
          url: `https://tile.openstreetmap.org/2/${i % 4}/${Math.floor(i / 4)}.png`
        }))
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'url', type: 'nominal', accessor: 'url' }
      ]
    },
    space: { width: 800, height: 600 },
    scales: {
      x: { type: 'linear', range: [0, 800] },
      y: { type: 'linear', range: [0, 600] }
    },
    layers: [
      {
        id: 'tiles',
        mark: { type: 'image' },
        encoding: {
          href: { field: 'url' },
          x: { field: 'x', scale: 'x' },
          y: { field: 'y', scale: 'y' },
          width: { value: 200 },
          height: { value: 150 }
        }
      },
      {
        id: 'vectors',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'vectorPath' },
          fill: { value: 'none' },
          stroke: { value: 'red' },
          strokeWidth: { value: 2 }
        }
      }
    ]
  },

  vectorTiles: {
    id: 'vector-tiles',
    title: 'Vector Tiles',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: []
    },
    space: { width: 800, height: 600 },
    scales: {},
    layers: [
      {
        id: 'water',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: '#eee' }
        }
      },
      {
        id: 'roads',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: 'none' },
          stroke: { value: '#000' },
          strokeWidth: { value: 0.75 }
        }
      }
    ]
  },

  webMercatorTiles: {
    id: 'web-mercator-tiles',
    title: 'Web Mercator Tiles',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 16 }, (_, i) => ({
          x: i % 4,
          y: Math.floor(i / 4),
          z: 2
        }))
      },
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'z', type: 'quantitative', accessor: 'z' }
      ]
    },
    space: { 
      width: 800, 
      height: 600,
      coordinates: [{
        id: 'mercator',
        type: 'geographic',
        projection: { type: 'mercator', scale: 512, translate: [256, 256] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'tiles',
        mark: { type: 'image' },
        encoding: {
          href: { field: 'url' },
          x: { field: 'x' },
          y: { field: 'y' },
          width: { value: 256 },
          height: { value: 256 }
        }
      }
    ]
  },

  seamlessZoomableMapTiles: {
    id: 'seamless-zoomable-map-tiles',
    title: 'Seamless Zoomable Map Tiles',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: []
    },
    space: { width: 800, height: 600 },
    scales: {},
    layers: [
      {
        id: 'tiles',
        mark: { type: 'image' },
        encoding: {
          href: { field: 'url' },
          x: { field: 'x' },
          y: { field: 'y' },
          width: { field: 'width' },
          height: { field: 'height' }
        }
      }
    ],
    behaviors: [
      {
        type: 'zoom',
        target: 'svg',
        params: { scaleExtent: [1, 16] },
        handlers: {
          zoom: { action: 'updateTiles' }
        }
      }
    ]
  },

  // === DRAG INTERACTIONS ===
  versorDragging: {
    id: 'versor-dragging',
    title: 'Versor Dragging',
    data: {
      source: {
        type: 'inline',
        data: []
      },
      fields: [
        { name: 'geometry', type: 'geojson', accessor: 'geometry' }
      ]
    },
    space: { 
      width: 600, 
      height: 600,
      coordinates: [{
        id: 'globe',
        type: 'geographic',
        projection: { type: 'orthographic', scale: 250, translate: [300, 300] }
      }]
    },
    scales: {},
    layers: [
      {
        id: 'sphere',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: 'white' },
          stroke: { value: 'black' }
        }
      },
      {
        id: 'land',
        mark: { type: 'geoshape' },
        encoding: {
          fill: { value: 'black' }
        }
      }
    ],
    behaviors: [
      {
        type: 'drag',
        target: 'svg',
        handlers: {
          drag: { action: 'rotateProjection' }
        }
      }
    ]
  },

  // === VOLCANO AND CONTOUR MAPS ===
  volcanoContours: {
    id: 'volcano-contours',
    title: 'Volcano Contours',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 10000 }, (_, i) => {
          const x = (i % 100) / 99;
          const y = Math.floor(i / 100) / 99;
          const z = Math.exp(-((x - 0.5) ** 2 + (y - 0.5) ** 2) * 20) * 100;
          return { x, y, z };
        })
      },
      transforms: [
        { type: 'contour', params: { x: 'x', y: 'y', z: 'z', thresholds: 20 } }
      ],
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'z', type: 'quantitative', accessor: 'z' }
      ]
    },
    space: { width: 600, height: 600 },
    scales: {
      x: { type: 'linear', range: [50, 550] },
      y: { type: 'linear', range: [550, 50] },
      color: { type: 'sequential', scheme: 'Turbo' }
    },
    layers: [
      {
        id: 'contours',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'black' }
        }
      }
    ]
  },

  geotiffContours: {
    id: 'geotiff-contours',
    title: 'GeoTIFF Contours',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 2500 }, (_, i) => {
          const x = (i % 50) / 49;
          const y = Math.floor(i / 50) / 49;
          const elevation = Math.sin(x * 4 * Math.PI) * Math.cos(y * 4 * Math.PI) * 1000 + 1000;
          return { x, y, elevation };
        })
      },
      transforms: [
        { type: 'contour', params: { x: 'x', y: 'y', z: 'elevation', thresholds: 15 } }
      ],
      fields: [
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'elevation', type: 'quantitative', accessor: 'elevation' }
      ]
    },
    space: { width: 800, height: 500 },
    scales: {
      color: { type: 'sequential', scheme: 'Terrain' }
    },
    layers: [
      {
        id: 'elevation',
        mark: { type: 'path' },
        encoding: {
          d: { field: 'path' },
          fill: { field: 'value', scale: 'color' },
          stroke: { value: 'white' },
          strokeWidth: { value: 0.5 }
        }
      }
    ]
  },

  // === SPECIALIZED INTERACTIONS ===
  filOcclusion: {
    id: 'fil-occlusion',
    title: 'Text Occlusion',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 100 }, (_, i) => ({
          text: `Label ${i}`,
          x: Math.random() * 800,
          y: Math.random() * 400,
          priority: 0
        }))
      },
      fields: [
        { name: 'text', type: 'nominal', accessor: 'text' },
        { name: 'x', type: 'quantitative', accessor: 'x' },
        { name: 'y', type: 'quantitative', accessor: 'y' },
        { name: 'priority', type: 'quantitative', accessor: 'priority' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {},
    layers: [
      {
        id: 'labels',
        mark: { type: 'text' },
        encoding: {
          x: { field: 'x' },
          y: { field: 'y' },
          text: { field: 'text' },
          fontSize: { value: 12 },
          fill: { value: 'black' }
        }
      }
    ],
    behaviors: [
      {
        type: 'hover',
        target: '.labels text',
        handlers: {
          mouseover: { action: 'highlightLabel' },
          mouseout: { action: 'unhighlightLabel' }
        }
      }
    ]
  },

  // === STYLED CHARTS ===
  styledAxes: {
    id: 'styled-axes',
    title: 'Styled Axes',
    data: {
      source: {
        type: 'inline',
        data: generateTimeSeriesData(100)
      },
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'extent' }, range: [350, 50] }
    },
    layers: [
      {
        id: 'line',
        mark: { type: 'line', generator: { type: 'line' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          stroke: { value: 'steelblue' },
          strokeWidth: { value: 2 }
        }
      },
      {
        id: 'x-axis',
        mark: { type: 'axis', params: { orient: 'bottom', tickFormat: 'd3.timeFormat("%b")' } },
        encoding: {
          scale: { value: 'x' },
          position: { value: [0, 350] }
        }
      },
      {
        id: 'y-axis',
        mark: { type: 'axis', params: { orient: 'left', tickFormat: 'd3.format("$.2f")' } },
        encoding: {
          scale: { value: 'y' },
          position: { value: [50, 0] }
        }
      }
    ]
  },

  inlineLabels: {
    id: 'inline-labels',
    title: 'Inline Labels',
    data: {
      source: {
        type: 'inline',
        data: generateStockData(['Apple', 'Google', 'Microsoft'], 50)
      },
      fields: [
        { name: 'symbol', type: 'nominal', accessor: 'symbol' },
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'price', type: 'quantitative', accessor: 'price' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'price', method: 'extent' }, range: [350, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'lines',
        mark: { type: 'line', generator: { type: 'line' }, groupBy: ['symbol'] },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'price', scale: 'y' },
          stroke: { field: 'symbol', scale: 'color' },
          strokeWidth: { value: 2 }
        }
      },
      {
        id: 'labels',
        mark: { type: 'text' },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y: { field: 'price', scale: 'y' },
          text: { field: 'symbol' },
          fill: { field: 'symbol', scale: 'color' },
          fontSize: { value: 10 }
        }
      }
    ]
  },

  // === TRANSITION CHARTS ===
  barChartTransitions: {
    id: 'bar-chart-transitions',
    title: 'Bar Chart Transitions',
    data: {
      source: {
        type: 'inline',
        data: generateCategoricalData(Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)))
      },
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 750], params: { padding: 0.1 } },
      y: { type: 'linear', domainFrom: { data: 'main', field: 'value', method: 'max', transform: values => [0, Math.max(...values)] }, range: [350, 50] }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'category', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          width: { value: 25 },
          height: { field: 'value', scale: 'y', transform: [{ type: 'offset', params: { offset: 350, operation: 'subtract' } }] },
          fill: { value: 'steelblue' }
        }
      }
    ],
    animations: [
      {
        trigger: 'load',
        sequence: [
          {
            target: '.bars rect',
            properties: { height: 0 },
            duration: 0
          },
          {
            target: '.bars rect',
            properties: { height: 'auto' },
            duration: 750,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  pieChartUpdate: {
    id: 'pie-chart-update',
    title: 'Pie Chart Update',
    data: {
      source: {
        type: 'inline',
        data: [
          { category: 'Apples', apples: 53245, oranges: 28479 },
          { category: 'Oranges', apples: 28479, oranges: 53245 },
          { category: 'Bananas', apples: 19697, oranges: 19697 },
          { category: 'Grapes', apples: 24037, oranges: 24037 }
        ]
      },
      transforms: [
        { type: 'pie', params: { value: 'apples' } }
      ],
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'apples', type: 'quantitative', accessor: 'apples' },
        { name: 'oranges', type: 'quantitative', accessor: 'oranges' }
      ]
    },
    space: { width: 400, height: 400 },
    scales: {
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'slices',
        mark: { type: 'arc', generator: { type: 'arc', params: { innerRadius: 60, outerRadius: 150 } } },
        encoding: {
          startAngle: { field: 'startAngle' },
          endAngle: { field: 'endAngle' },
          fill: { field: 'category', scale: 'color' }
        }
      }
    ],
    animations: [
      {
        trigger: 'update',
        sequence: [
          {
            target: '.slices path',
            properties: { 'd': 'newPath' },
            duration: 750,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  stackedToGroupedBars: {
    id: 'stacked-to-grouped-bars',
    title: 'Stacked to Grouped Bars',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 10 }, (_, i) => ({
          category: `Cat ${i}`,
          series1: Math.random() * 50 + 10,
          series2: Math.random() * 40 + 15,
          series3: Math.random() * 30 + 20
        }))
      },
      transforms: [
        { type: 'stack', params: { keys: ['series1', 'series2', 'series3'] } }
      ],
      fields: [
        { name: 'category', type: 'nominal', accessor: 'category' },
        { name: 'series', type: 'nominal', accessor: 'series' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'band', domainFrom: { data: 'main', field: 'category', method: 'values' }, range: [50, 750], params: { padding: 0.1 } },
      y: { type: 'linear', range: [350, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'bars',
        mark: { type: 'rect' },
        encoding: {
          x: { field: 'category', scale: 'x' },
          y: { field: 'y1', scale: 'y' },
          width: { value: 70 },
          height: { field: 'y0', transform: [{ type: 'offset', params: { offset: 'y1', operation: 'subtract' } }] },
          fill: { field: 'series', scale: 'color' }
        }
      }
    ],
    animations: [
      {
        trigger: 'toggle',
        sequence: [
          {
            target: '.bars rect',
            properties: { x: 'groupedX', width: 'groupedWidth' },
            duration: 750,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  streamgraphTransitions: {
    id: 'streamgraph-transitions',
    title: 'Streamgraph Transitions',
    data: {
      source: {
        type: 'inline',
        data: Array.from({ length: 50 }, (_, i) => ({
          date: new Date(2020, 0, i + 1),
          series1: Math.random() * 30 + 10,
          series2: Math.random() * 25 + 15,
          series3: Math.random() * 20 + 5,
          series4: Math.random() * 35 + 20
        }))
      },
      transforms: [
        { type: 'stack', params: { keys: ['series1', 'series2', 'series3', 'series4'], offset: 'wiggle' } }
      ],
      fields: [
        { name: 'date', type: 'temporal', accessor: 'date' },
        { name: 'series', type: 'nominal', accessor: 'series' },
        { name: 'value', type: 'quantitative', accessor: 'value' }
      ]
    },
    space: { width: 800, height: 400 },
    scales: {
      x: { type: 'time', domainFrom: { data: 'main', field: 'date', method: 'extent' }, range: [50, 750] },
      y: { type: 'linear', range: [350, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'streams',
        mark: { type: 'area', generator: { type: 'area', curve: 'curveBasis' } },
        encoding: {
          x: { field: 'date', scale: 'x' },
          y0: { field: 'y0', scale: 'y' },
          y1: { field: 'y1', scale: 'y' },
          fill: { field: 'series', scale: 'color' }
        }
      }
    ],
    animations: [
      {
        trigger: 'update',
        sequence: [
          {
            target: '.streams path',
            properties: { 'd': 'newPath' },
            duration: 1500,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  },

  // === REAL-TIME HORIZON ===
  realtimeHorizonChart: {
    id: 'realtime-horizon-chart',
    title: 'Real-time Horizon Chart',
    data: {
      source: {
        type: 'stream',
        url: 'ws://localhost:8080/data'
      },
      transforms: [
        { type: 'window', params: { size: 100 } }
      ],
      fields: [
        { name: 'timestamp', type: 'temporal', accessor: 'timestamp' },
        { name: 'value', type: 'quantitative', accessor: 'value' },
        { name: 'series', type: 'nominal', accessor: 'series' }
      ]
    },
    space: { width: 800, height: 300 },
    scales: {
      x: { type: 'time', range: [50, 750] },
      y: { type: 'linear', range: [0, 50] },
      color: { type: 'ordinal', scheme: 'Category10' }
    },
    layers: [
      {
        id: 'horizons',
        mark: { type: 'area', generator: { type: 'area' } },
        encoding: {
          x: { field: 'timestamp', scale: 'x' },
          y: { field: 'value', scale: 'y' },
          fill: { field: 'series', scale: 'color' }
        }
      }
    ],
    animations: [
      {
        trigger: 'update',
        sequence: [
          {
            target: '.horizons path',
            properties: { transform: 'translateX(-1px)' },
            duration: 50,
            easing: 'easeLinear'
          }
        ]
      }
    ]
  }
};

// Helper function to get all chart type names
export function getAllCompleteChartTypes(): string[] {
  return Object.keys(completeChartSchemas);
}

// Helper function to get schema by type
export function getCompleteSchemaByType(type: string): CanonicalChartSchema | null {
  return completeChartSchemas[type] || null;
}

// Export count for verification
export const TOTAL_CHART_COUNT = Object.keys(completeChartSchemas).length;