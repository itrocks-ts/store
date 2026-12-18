import { baseType }          from '@itrocks/class-type'
import type { ObjectOrType } from '@itrocks/class-type'
import type { Type }         from '@itrocks/class-type'
import { typeOf }            from '@itrocks/class-type'
import { decorate }          from '@itrocks/decorator/class'
import { decorateCallback }  from '@itrocks/decorator/class'
import { decoratorOf }       from '@itrocks/decorator/class'
import { ownDecoratorOf }    from '@itrocks/decorator/class'

export { ReadWith, readWithOf }   from './read-with'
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

export function Store(name: string | false = '')
{
	return decorateCallback(STORE, function(target) {
		if ((name !== false) && depends.setTransformers) {
			depends.setTransformers(target)
		}
		if (name !== '') {
			return name
		}
		return depends.toStoreName(baseType(target).name)
	})
}

export function storeOf(target: ObjectOrType)
{
	return decoratorOf<string | false>(target, STORE, false)
}
