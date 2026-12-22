<?php

// The symbols that the snippets of the type reference (PHPSTAN_TYPE_CATEGORIES) mention without declaring them.

class TypeExampleParent
{
    protected string $name = '';
}

class User
{
}

/** @template T */
class Collection
{
}

/** @template T */
interface Repository
{
}

/** @template T of array<string, mixed> */
trait AttributeTrait
{
}

class Foo
{
    public const TYPES = ['admin' => 1, 'editor' => 2];
}

class JsonFlags
{
    public const PRETTY = JSON_PRETTY_PRINT;
}

class Permissions
{
    public const ADMIN_READ = 'admin_read';
}

class Status
{
    public const IS_ACTIVE_NOW = 'active_now';
}

class Direction
{
    public const UP = 'up';
}
