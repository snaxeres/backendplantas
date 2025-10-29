class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excludedFields = ['page', 'sort', 'limit', 'fields', 'q'];
    excludedFields.forEach(el => delete queryObj[el]);

    // Filtros específicos para arrays
    if (queryObj.categoria) {
      this.query = this.query.where('categoria').equals(queryObj.categoria);
    }
    if (queryObj.ubicacion) {
      this.query = this.query.where('ubicacion').in([queryObj.ubicacion]);
    }
    if (queryObj.requisitos_sol) {
      this.query = this.query.where('requisitos_sol').equals(queryObj.requisitos_sol);
    }
    if (queryObj.requisitos_riego) {
      this.query = this.query.where('requisitos_riego').equals(queryObj.requisitos_riego);
    }
    if (queryObj.clima_recomendado) {
      this.query = this.query.where('clima_recomendado').in([queryObj.clima_recomendado]);
    }

    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }

    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }

    return this;
  }

  paginate() {
    const page = parseInt(this.queryString.page, 10) || 1;
    const limit = parseInt(this.queryString.limit, 10) || 10;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    this.page = page;
    this.limit = limit;

    return this;
  }

  search() {
    if (this.queryString.q) {
      this.query = this.query.find({
        $text: {
          $search: this.queryString.q
        }
      });
    }
    return this;
  }
}

export default APIFeatures;