## Setup

```
npm install
npm run generate-migrate
npm run dev
```

## Page should return

```
{
  "jsonapi": {
    "version": "1.1"
  },
  "links": {
    "self": "http://localhost:3000/user",
    "first": "http://localhost:3000/user?page%5Blimit%5D=100",
    "last": "http://localhost:3000/user?page%5Boffset%5D=-100",
    "prev": null,
    "next": null
  },
  "data": [],
  "meta": {
    "total": 0
  }
}
```

### borken branch -- new-client

- updated to use the new generated cleint
  - added `prisma.config.ts`
  - edited `schema.zmodel` client section
  - updated `package.json` run script
  - updated imports in `src/server/db.ts`
- cleanup and test
  - delete `node_modules`
  - re-run setup from above

- actual results
  - first refreshes get
  ```
  {
    "message": "An unhandled error occurred: TypeError: Cannot convert undefined or null to object"
  }
  ```
  -refresh 2 or 3 times and output changes to
  ```
  {
  "errors": [
      {
        "status": 404,
        "code": "unsupported-model",
        "title": "Unsupported model type",
        "detail": "Model user doesn't exist"
      }
    ]
  }
  ```
