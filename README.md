# Canonical D3 Chart Schema System

A truly universal, canonical schema structure for rendering **any** D3.js chart without chart-type-specific logic. This system eliminates all switch/if statements during rendering by using a completely declarative, data-driven approach.

**✨ Now includes complete default data for all 154+ D3 chart types!**

## Features

- **🎯 Zero Chart-Type Logic**: No switch statements or if/else chains based on chart type
- **🔄 Universal Rendering**: Single renderer handles all 154+ D3 chart types
- **📊 Complete Coverage**: All 154+ chart types with realistic default data
- **🧠 Smart Data Analysis**: Automatic schema generation from data structure analysis
- **🎨 Declarative Design**: Pure data-driven configuration
- **⚡ High Performance**: Optimized rendering pipeline with caching and lazy evaluation
- **🔧 Extensible**: Easy to add new mark types, transforms, and behaviors
- **📱 Responsive**: Built-in responsive design and interaction handling
- **♿ Accessible**: Comprehensive accessibility features
- **🎭 Animated**: Rich animation and transition system
- **🎲 Ready-to-Use**: Complete default data for immediate testing

## Core Philosophy

Instead of having different renderers for different chart types, this system uses a **canonical schema** that describes:

1. **Data Pipeline**: How to load, transform, and process data
2. **Visual Space**: Canvas dimensions, coordinate systems, clipping
3. **Scales**: Universal scale definitions for any encoding channel
4. **Layers**: Ordered rendering pipeline with marks and encodings
5. **Behaviors**: Interaction patterns and event handling
6. **Animations**: Transition sequences and timing

This approach means:
- ✅ **One renderer** handles everything
- ✅ **No chart-type conditionals** in rendering code
- ✅ **Easy to extend** with new chart types
- ✅ **Consistent behavior** across all visualizations
- ✅ **Composable** - mix and match any elements

## Quick Start

### Automatic Chart Creation

```typescript
import CanonicalChartSystem from 'd3-chart-schema';

// Create any chart automatically from data
const container = document.querySelector('#chart') as SVGElement;
const data = [
  { category: 'A', value: 30, date: new Date('2023-01-01') },
  { category: 'B', value: 80, date: new Date('2023-02-01') },
  { category: 'C', value: 45, date: new Date('2023-03-01') }
];

// System automatically analyzes data and creates optimal visualization
const chart = await CanonicalChartSystem.createFromData(container, data, {
  title: 'My Chart',
  width: 800,
  height: 400
});
```

### Browse All 154+ Chart Types

```typescript
import { completeChartSchemas, getAllCompleteChartTypes } from 'd3-chart-schema';

// Get all available chart types
const chartTypes = getAllCompleteChartTypes();
console.log(`${chartTypes.length} chart types available!`);

// Render any chart type with default data
const barChart = completeChartSchemas.barChart;
const scatterPlot = completeChartSchemas.scatterPlot;
const forceGraph = completeChartSchemas.forceDirectedGraph;
const choropleth = completeChartSchemas.choropleth;
// ... and 150+ more!
```

### Manual Schema Definition

```typescript
import { CanonicalChartSchema, CanonicalChartSystem } from 'd3-chart-schema';

// Define any chart with canonical schema
const schema: CanonicalChartSchema = {
  id: 'my-chart',
  title: 'Universal Chart',
  
  data: {
    source: {
      type: 'inline',
      data: myData
    },
    fields: [
      { name: 'x', type: 'quantitative', accessor: 'x' },
      { name: 'y', type: 'quantitative', accessor: 'y' }
    ]
  },
  
  space: {
    width: 800,
    height: 400
  },
  
  scales: {
    x: {
      type: 'linear',
      domainFrom: { data: 'main', field: 'x', method: 'extent' },
      range: [50, 750]
    },
    y: {
      type: 'linear', 
      domainFrom: { data: 'main', field: 'y', method: 'extent' },
      range: [350, 50]
    }
  },
  
  layers: [
    {
      id: 'points',
      mark: { type: 'circle' },
      encoding: {
        x: { field: 'x', scale: 'x' },
        y: { field: 'y', scale: 'y' },
        size: { value: 4 }
      }
    }
  ]
};

const chart = await CanonicalChartSystem.createChart(container, schema);
```

## Examples of Any Chart Type

### Force-Directed Network

```typescript
const networkSchema: CanonicalChartSchema = {
  id: 'network',
  title: 'Social Network',
  
  data: {
    source: {
      type: 'inline',
      data: { nodes: [...], links: [...] }
    },
    transforms: [
      { type: 'force', params: { /* force simulation config */ } }
    ]
  },
  
  // ... scales, layers, behaviors
};
```

### Geographic Choropleth

```typescript
const mapSchema: CanonicalChartSchema = {
  id: 'map',
  
  data: {
    source: { type: 'url', url: '/data/world.topojson' },
### 1. **No Chart-Type Branching**
```typescript
// ❌ Traditional approach
switch (chartType) {
  case 'bar': return renderBarChart(data);
  case 'line': return renderLineChart(data);
  case 'scatter': return renderScatterPlot(data);
  // ... 150+ more cases
}

// ✅ Canonical approach
return renderer.render(schema); // Works for ANY chart type
```

### 2. **Universal Data Pipeline**
```typescript
// Any data transformation works with any chart type
data: {
  source: { type: 'url', url: '/api/data' },
  transforms: [
    { type: 'filter', params: { predicate: d => d.value > 0 } },
    { type: 'group', params: { by: 'category' } },
    { type: 'stack', params: { keys: ['a', 'b', 'c'] } }
  ]
}
```

### 3. **Composable Layers**
```typescript
// Mix any mark types in any combination
layers: [
  { mark: { type: 'rect' }, encoding: { /* bar chart */ } },
  { mark: { type: 'line' }, encoding: { /* trend line */ } },
  { mark: { type: 'text' }, encoding: { /* labels */ } },
  { mark: { type: 'circle' }, encoding: { /* outliers */ } }
]
```

### 4. **Universal Interactions**
```typescript
// Same interaction system works for all chart types
behaviors: [
  { type: 'zoom', target: 'svg' },
  { type: 'brush', target: '.marks' },
  { type: 'hover', target: '.data-points' }
]
```

## Supported Visualizations

The canonical schema can represent **all 154+** D3 visualizations with complete default data:

### Basic Charts (12 types)
- Bar, horizontal bar, stacked bar, grouped bar, diverging bar
- Line, multi-line, area, stacked area, streamgraph
- Scatter, bubble, dot plot, beeswarm

### Statistical Charts (15 types)  
- Histogram, box plot, violin plot, density contour, hexbin
- Heatmap, calendar, ridgeline, parallel coordinates, SPLOM
- Q-Q plot, kernel density, normal quantile, bivariate choropleth

### Hierarchical Charts (12 types)
- Treemap, sunburst, icicle, pack, tree, cluster
- Indented tree, radial tree, radial cluster, cascaded treemap
- Nested treemap, collapsible tree, tree of life

### Network Charts (8 types)
- Force-directed, arc diagram, Sankey, chord diagram
- Hierarchical edge bundling, mobile patent suits, temporal networks
- Disjoint force graphs, force-directed trees

### Geographic Charts (20 types)
- Choropleth, cartogram, spike map, bubble map, world map
- Orthographic, stereographic, projection comparisons
- Tissot indicatrix, graticule labels, antimeridian cutting
- Clipped map tiles, raster tiles, vector tiles, Web Mercator
- US/World airports Voronoi, seamless zoomable tiles

### Specialized Charts (25 types)
- Candlestick, Bollinger bands, horizon, slope, Marimekko
- Timeline, Gantt, difference, radial area, moving average
- Change line, index chart, inequality visualizations
- Cancer survival rates, parallel sets, Marey's trains
- New Zealand tourists, Icelandic population, revenue formats
- Impact of vaccines, sea ice extent, styled axes, inline labels

### Interactive Charts (15 types)
- Brushable scatterplot/matrix, zoomable area/bar/circle packing
- Zoomable icicle/sunburst/treemap, zoom to bounding box
- Panable chart, scatterplot tour, smooth zooming
- Connected scatterplot, line with tooltip

### Animated Charts (12 types)
- Animated treemap, arc tween, bar chart transitions
- Pie chart update, stacked-to-grouped bars, streamgraph transitions
- Real-time horizon, world tour, projection transitions
- Orthographic-to-equirectangular, temporal force graphs

### Advanced Visualizations (35+ types)
- Star map, solar path, solar terminator, vector field
- Threshold/gradient encoding, variable color line
- Volcano/GeoTIFF contours, Versor dragging, text occlusion
- US population trends, Walmart growth, and many more specialized visualizations

## API Reference

### CanonicalChartSystem

```typescript
// Create any chart
static async createChart(container: SVGElement, schema: CanonicalChartSchema): Promise<CanonicalChartRenderer>

// Auto-generate from data
static async createFromData(container: SVGElement, data: any[], options?: any): Promise<CanonicalChartRenderer>

// Generate schema from data analysis
static generateSchemaFromData(data: any[], options?: any): CanonicalChartSchema

// Validate schema
static validateSchema(schema: CanonicalChartSchema): ValidationResult

// Get examples
static getExamples(): Record<string, CanonicalChartSchema>

// Get all 154+ chart types with default data
static getAllChartTypes(): string[]

// Get specific chart with default data
static getChartByType(type: string): CanonicalChartSchema
```

### CanonicalChartRenderer

```typescript
// Update with new data
renderer.updateData(newData: any[]): void

// Update schema
renderer.updateSchema(updates: Partial<CanonicalChartSchema>): void

// Access scales and data
renderer.getScale(name: string): any
renderer.getData(name?: string): any[]

// State management
renderer.setState(key: string, value: any): void
renderer.getState(key: string): any
```

## Schema Structure

```typescript
interface CanonicalChartSchema {
  id: string;
  title?: string;
  
  // Universal data pipeline
  data: {
    source: DataSource;           // Where data comes from
    transforms?: TransformStep[]; // How to process it
    fields: FieldDefinition[];    // What fields mean
  };
  
  // Visual space definition
  space: {
    width: number;
    height: number;
    coordinates?: CoordinateSystem[]; // Cartesian, polar, geographic
    clips?: ClipDefinition[];         // Clipping regions
  };
  
  // Scale definitions (any number, any type)
  scales: Record<string, ScaleDefinition>;
  
  // Rendering layers (ordered)
  layers: LayerDefinition[];
  
  // Interaction behaviors
  behaviors?: BehaviorDefinition[];
  
  // Animation sequences  
  animations?: AnimationDefinition[];
}
```

## Transform System

Universal transforms work with any data:

```typescript
transforms: [
  { type: 'filter', params: { predicate: d => d.value > 0 } },
  { type: 'sort', params: { field: 'date', order: 'ascending' } },
  { type: 'group', params: { by: 'category' } },
  { type: 'stack', params: { keys: ['a', 'b', 'c'] } },
  { type: 'bin', params: { field: 'value', thresholds: 20 } },
  { type: 'hierarchy', params: { value: 'size', children: 'children' } },
  { type: 'force', params: { /* simulation config */ } },
  { type: 'projection', params: { type: 'mercator' } },
  { type: 'contour', params: { bandwidth: 20 } },
  { type: 'voronoi', params: { x: 'longitude', y: 'latitude' } }
]
```

## Mark System

Universal mark types with generators:

```typescript
mark: {
  type: 'line',           // Basic mark type
  generator: {            // Optional generator
    type: 'line',
    curve: 'curveMonotoneX',
    params: { /* custom config */ }
  },
  groupBy: ['series'],    // Group data
  params: { /* mark-specific params */ }
}
```

## Encoding System

Universal encoding channels:

```typescript
encoding: {
  x: { field: 'date', scale: 'x' },
  y: { field: 'value', scale: 'y' },
  color: { field: 'category', scale: 'color' },
  size: { field: 'magnitude', scale: 'size' },
  opacity: { value: 0.7 },
  stroke: { field: 'type', scale: 'stroke' },
  // ... any channel can map to any field
}
```

## Contributing

This canonical approach makes contributions much easier with 154+ examples:

1. **New chart types**: Just add examples, no renderer changes needed
2. **New transforms**: Add to transform system, works with all charts
3. **New interactions**: Add to behavior system, universal application
4. **New mark types**: Add to mark system, composable with everything
5. **Complete coverage**: All major D3 chart types already included with data

## License

MIT License - see LICENSE file for details.