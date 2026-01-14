import { Animal as AnimalType } from '../types';
import { randomBetween } from '../utils/helpers';

export class CreatureEntity {
  static create(props: Partial<AnimalType>): AnimalType {
    return {
      id: props.id || '',
      type: props.type || 'deer',
      x: props.x || 0,
      y: props.y || 0,
      status: props.status || 'visible',
      assetUrl: props.assetUrl
    };
  }

  static updatePosition(animal: AnimalType, width: number, height: number): AnimalType {
    const movementSpeed = 0.5;
    const nextX = animal.x + randomBetween(-movementSpeed, movementSpeed);
    const nextY = animal.y + randomBetween(-movementSpeed, movementSpeed);
    
    const boundedX = Math.max(50, Math.min(width - 50, nextX));
    const boundedY = Math.max(200, Math.min(height - 50, nextY));

    return {
      ...animal,
      x: boundedX,
      y: boundedY
    };
  }

  static reactToWildfire(animal: AnimalType, isActive: boolean): AnimalType {
    if (isActive && animal.status !== 'fleeing') {
      return {
        ...animal,
        status: 'fleeing'
      };
    } else if (!isActive && animal.status === 'fleeing') {
      return {
        ...animal,
        status: 'visible'
      };
    }
    return animal;
  }

  static getColor(animal: AnimalType): string {
    const colorMap: Record<string, string> = {
      deer: '#8B4513',
      rabbit: '#F5F5DC',
      bird: '#4169E1',
      squirrel: '#A0522D',
      fox: '#FF4500'
    };
    return colorMap[animal.type] || '#8B4513';
  }
}

