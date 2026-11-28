import type { ObjectOrType } from '@itrocks/class-type'
import { decorate }          from '@itrocks/decorator/property'
import { decoratorOf }       from '@itrocks/decorator/property'

const SKIP_WRITE = Symbol('skipWrite')

export function SkipWrite<T extends object>()
{
	return decorate<T>(SKIP_WRITE, true)
}

export function skipWriteOf<T extends object>(target: ObjectOrType<T>, property: keyof T)
{
	return decoratorOf<boolean, T>(target, property, SKIP_WRITE, false)
}
