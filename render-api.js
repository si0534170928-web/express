import axios from 'axios';

const options = {
  method: 'PATCH',
  url: 'https://api.render.com/v1/services/serviceId',
  headers: {
    accept: 'application/json',
    'content-type': 'application/json',
    authorization: 'Bearer rnd_rqyakZBAp2rRj6WVqFEc4v60n7n5'
  },
  data: {
    autoDeploy: 'yes',
    serviceDetails: {pullRequestPreviewsEnabled: 'no', previews: {generation: 'off'}}
  }
};

axios
  .request(options)
  .then(res => console.log(res.data))
  .catch(err => console.error(err));