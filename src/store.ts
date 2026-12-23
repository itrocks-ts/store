import { baseType }            from '@itrocks/class-type'
import type { ObjectOrType }   from '@itrocks/class-type'
import type { Type }           from '@itrocks/class-type'
import { typeOf }              from '@itrocks/class-type'
import { decorate }            from '@itrocks/decorator/class'
import { decorateCallback }    from '@itrocks/decorator/class'
import { decoratorOf }         from '@itrocks/decorator/class'
import { ownDecoratorOf }      from '@itrocks/decorator/class'
import { JSON }                from './property-store'
import { PropertyStore }       from './property-store'
import { propertyStoreNameOf } from './property-store'
import { propertyStoreOf }     from './property-store'

export { JSON, type PropertyStore }

export { ReadWith,  readWithOf }  from './read-with'
export { SkipWrite, skipWriteOf } from './skip-write'

const FORMER_STORE = Symbol('formerStore')
const STORE        = Symbol('store')

type Dependencies = {
	setTransformers?: (target: Type) => void
	toStoreName:      (className: string) => string
}

const depends: Dependencies = {
	toStoreName: targetName => targetName
}

export function FormerStore(...names: string[])
{
	return decorate(FORMER_STORE, names)
}

export function formerStoresOf(target: ObjectOrType): readonly string[]
{
	return ownDecoratorOf<readonly string[]>(baseType(typeOf(target)), FORMER_STORE, [])
}

export function storeDependsOn(dependencies: Partial<Dependencies>)
{
	Object.assign(depends, dependencies)
}

export function Store(name?: string | false): ClassDecorator & ParameterDecorator & PropertyDecorator
export function Store(format: typeof JSON): ParameterDecorator & PropertyDecorator
export function Store(name: string, format: typeof JSON): ParameterDecorator & PropertyDecorator
export function Store(format: typeof JSON, name: string): ParameterDecorator & PropertyDecorator
export function Store(name: PropertyStore = '', second?: string | typeof JSON)
{
	const decorateClass = decorateCallback(STORE, function(target) {
		if ((name !== false) && depends.setTransformers) {
			depends.setTransformers(target)
		}
		if (name !== '') {
			return name
		}
		return depends.toStoreName(baseType(target).name)
	})
	return (target: object, property?: string | symbol, descriptorOrIndex?: PropertyDescriptor | number) => {
		if ((property !== undefined) || (typeof descriptorOrIndex === 'number')) {
			const index = (typeof descriptorOrIndex === 'number') ? descriptorOrIndex : undefined
			PropertyStore(name, second)(target, property, index)
			return
		}
		if ((name === JSON) || (second !== undefined)) {
			throw new TypeError('Storage formats require a property')
		}
		decorateClass(target as Type)
	}
}

export function storeOf(target: ObjectOrType): string | false
export function storeOf<T extends object>(target: ObjectOrType<T>, property: keyof T): string | false
export function storeOf<T extends object>(target: ObjectOrType<T>, property?: keyof T)
{
	if (property !== undefined) {
		return propertyStoreNameOf(target, property)
	}
	return decoratorOf<string | false>(target, STORE, false)
}

export function storeFormatOf(target: ObjectOrType): undefined
export function storeFormatOf<T extends object>(target: ObjectOrType<T>, property: keyof T): typeof JSON | false | undefined
export function storeFormatOf<T extends object>(target: ObjectOrType<T>, property?: keyof T)
{
	return (property === undefined) ? undefined : propertyStoreOf(target, property)
}
