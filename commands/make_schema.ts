import { args, BaseCommand } from '@adonisjs/core/ace'
import string from '@adonisjs/core/helpers/string'

import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class MakeSchema extends BaseCommand {
  static commandName = 'make:schema'
  static description = 'Create a new Drizzle schema file.'

  static options: CommandOptions = {}

  @args.string({ description: 'Name of the schema file' })
  declare name: string

  async run() {
    const schemaPath = 'app/schemas'
    const fileName = this.name.split('/').pop()!
    const tableName = string.pluralize(string.snakeCase(fileName))
    const schemaName = string.capitalCase(tableName)

    const codemods = await this.createCodemods()
    await codemods.makeUsingStub(this.app.commandsPath('stubs'), 'make/schema.stub', {
      filePath: schemaPath + '/' + this.name + '.ts',
      tableName,
      schemaName,
    })
  }
}
