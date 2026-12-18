import type { ObjectOrType } from '@itrocks/class-type'
import { decorate }          from '@itrocks/decorator/property'
import { decoratorOf }       from '@itrocks/decorator/property'

const READ_WITH = Symbol('readWith')

export function ReadWith<T extends object>(...properties: (keyof T & string)[])
{
	if (properties.some(property => !property || property.includes('.'))) {
		throw new TypeError('ReadWith expects scalar properties on the same object')
	}
	return decorate<T>(READ_WITH, properties)
}

export function readWithOf<T extends object>(target: ObjectOrType<T>, property: keyof T): readonly string[]
{
	return decoratorOf<readonly string[], T>(target, property, READ_WITH, [])
}
