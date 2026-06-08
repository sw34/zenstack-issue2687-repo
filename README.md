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
