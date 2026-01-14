const iconInstructions = () => {
  const methods = [
    {
      title: 'USE ONLINE TOOL (Easiest):',
      steps: [
        'Go to https://www.favicon-generator.org/',
        'Upload any image or use text "🌲"',
        'Download and extract to icons/ folder'
      ]
    },
    {
      title: 'USE IMAGE EDITOR:',
      steps: [
        'Create 16x16, 48x48, and 128x128 PNG files',
        'Fill with forest green color (#228B22)',
        'Save as icon16.png, icon48.png, icon128.png',
        'Place in icons/ folder'
      ]
    },
    {
      title: 'USE PYTHON (if installed):',
      steps: [
        'pip install Pillow',
        'python -c "from PIL import Image; [Image.new(\'RGB\', (s, s), \'#228B22\').save(f\'icons/icon{s}.png\') for s in [16, 48, 128]]"'
      ]
    },
    {
      title: 'DOWNLOAD PLACEHOLDER:',
      steps: [
        'Any 16x16, 48x48, 128x128 PNG files will work',
        'They don\'t need to be fancy, just need to exist'
      ]
    }
  ];

  const output = methods.map((method, idx) => {
    const header = `${idx + 1}. ${method.title}`;
    const body = method.steps.map(step => `   - ${step}`).join('\n');
    return `${header}\n${body}`;
  }).join('\n\n');

  console.log(output);
};

iconInstructions();
