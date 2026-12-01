// Replace these illustrative choices with project-specific options.
window.chooserConfig = {
  title: 'Design chooser',
  preview: 'preview.html',
  groups: [
    {
      id: 'layout', label: 'Layout', default: 'column',
      options: [
        { id: 'column', label: 'Reading column' },
        { id: 'split', label: 'Split editorial' },
      ],
    },
    {
      id: 'palette', label: 'Palette', default: 'paper',
      options: [
        {
          id: 'paper', label: 'Clear paper', swatches: ['#f5f7f3', '#292922', '#8c3d2c'],
          vars: { '--paper': '#f5f7f3', '--ink': '#292922', '--accent': '#8c3d2c' },
        },
        {
          id: 'blue', label: 'Blue ink', swatches: ['#eef3ff', '#152441', '#274ea2'],
          vars: { '--paper': '#eef3ff', '--ink': '#152441', '--accent': '#274ea2' },
        },
        {
          id: 'night', label: 'Night garden', swatches: ['#1e2c24', '#f2f7e9', '#d3e995'],
          vars: { '--paper': '#1e2c24', '--ink': '#f2f7e9', '--accent': '#d3e995' },
        },
      ],
    },
    {
      id: 'fonts', label: 'Font pair', default: 'editorial',
      options: [
        {
          id: 'editorial', label: 'Georgia / Helvetica',
          vars: { '--heading': 'Georgia, serif', '--body': 'Helvetica, Arial, sans-serif' },
        },
        {
          id: 'modern', label: 'Helvetica / Georgia',
          vars: { '--heading': 'Helvetica, Arial, sans-serif', '--body': 'Georgia, serif' },
        },
      ],
    },
    {
      id: 'heading-weight', label: 'Heading weight', default: '700',
      options: [
        { id: '400', label: 'Regular (400)', vars: { '--heading-weight': '400' } },
        { id: '700', label: 'Bold (700)', vars: { '--heading-weight': '700' } },
      ],
    },
    {
      id: 'title-size', label: 'Title size', default: '64',
      options: [
        { id: '48', label: '48 px', vars: { '--title-size': '48px' } },
        { id: '64', label: '64 px', vars: { '--title-size': '64px' } },
        { id: '80', label: '80 px', vars: { '--title-size': '80px' } },
      ],
    },
    {
      id: 'body-weight', label: 'Body weight', default: '400',
      options: [
        { id: '400', label: 'Regular (400)', vars: { '--body-weight': '400' } },
        { id: '700', label: 'Bold (700)', vars: { '--body-weight': '700' } },
      ],
    },
    {
      id: 'body-size', label: 'Body size', default: '18',
      options: [
        { id: '16', label: '16 px', vars: { '--body-size': '16px' } },
        { id: '18', label: '18 px', vars: { '--body-size': '18px' } },
        { id: '20', label: '20 px', vars: { '--body-size': '20px' } },
      ],
    },
    {
      id: 'leading', label: 'Body line height', default: '1.55',
      options: [
        { id: '1.4', label: '1.40', vars: { '--leading': '1.4' } },
        { id: '1.55', label: '1.55', vars: { '--leading': '1.55' } },
        { id: '1.7', label: '1.70', vars: { '--leading': '1.7' } },
      ],
    },
  ],
};
