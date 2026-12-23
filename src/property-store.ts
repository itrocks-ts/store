import type { ObjectOrType } from '@itrocks/class-type'
import { decorate }          from '@itrocks/decorator/property'
import { decoratorOf }       from '@itrocks/decorator/property'
import { toColumn }          from '@itrocks/rename'

export const JSON = Symbol('json')

export type PropertyStore = string | false | typeof JSON

const PROPERTY_STORE = Symbol('propertyStore')
const STORE_FORMAT   = Symbol('storeFormat')

export function PropertyStore(value: PropertyStore = '', second?: string | typeof JSON)
{
	if (
		(second !== undefined)
		&& !(((typeof value === 'string') && (second === JSON)) || ((value === JSON) && (typeof second === 'string')))
	) {
		throw new TypeError('Expected a column name and a storage format')
	}
	const format     = (value === false) ? false : ((value === JSON) || (second === JSON)) ? JSON : undefined
	const formatting = decorate<any>(STORE_FORMAT, format)
	const name       = (typeof value === 'string') ? value : (typeof second === 'string') ? second : value
	const setting    = decorate<any>(PROPERTY_STORE, name)
	return (target: any, property?: string | symbol, index?: number) => {
		setting(target, property, index)
		formatting(target, property, index)
	}
}

export function propertyStoreOf<T extends object>(target: ObjectOrType<T>, property: keyof T)
{
	return decoratorOf<typeof JSON | false | undefined, T>(target, property, STORE_FORMAT, undefined)
}

export function propertyStoreNameOf<T extends object>(target: ObjectOrType<T>, property: keyof T)
{
	const value = decoratorOf<PropertyStore | undefined, T>(target, property, PROPERTY_STORE, undefined)
	if (propertyStoreOf(target, property) === false) return false
	if ((typeof value === 'string') && value) return value
	return toColumn(String(property))
}
