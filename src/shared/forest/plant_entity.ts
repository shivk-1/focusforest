import { Tree as TreeType } from '../types';

export class PlantEntity {
  static create(props: Partial<TreeType>): TreeType {
    return {
      id: props.id || '',
      type: props.type || 'oak',
      height: props.height || 30,
      x: props.x || 0,
      y: props.y || 0,
      status: props.status || 'healthy',
      age: props.age || 0,
      assetUrl: props.assetUrl,
      burnIntensity: props.burnIntensity
    };
  }

  static grow(tree: TreeType, rate: number = 1): TreeType {
    if (tree.status === 'healthy') {
      return {
        ...tree,
        height: Math.min(tree.height + rate, 100),
        age: tree.age + 1
      };
    }
    return tree;
  }

  static getColor(tree: TreeType): string {
    switch (tree.status) {
      case 'healthy':
        return '#228B22';
      case 'burning':
        const intensity = tree.burnIntensity || 0;
        const r = Math.floor(255);
        const g = Math.floor(69 + (255 - 69) * (1 - intensity));
        const b = Math.floor(0);
        return `rgb(${r}, ${g}, ${b})`;
      case 'burnt':
        return '#2F2F2F';
      case 'recovering':
        return '#8FBC8F';
      default:
        return '#228B22';
    }
  }
}

