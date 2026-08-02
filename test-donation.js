import axios from 'axios';

async function test() {
  // get event
  const events = await axios.get('http://localhost:5000/api/events');
  const eventId = events.data.data[0]._id;

  console.log('Event ID:', eventId);

  // get initial total
  const initial = await axios.get(`http://localhost:5000/api/donations/event/${eventId}/total`);
  console.log('Initial total:', initial.data);

  // create donation
  const create = await axios.post('http://localhost:5000/api/donations', {
    eventId,
    donorName: 'Test',
    donorEmail: 'test@test.com',
    amount: 100
  });
  console.log('Create donation:', create.data);

  // get new total
  const newTotal = await axios.get(`http://localhost:5000/api/donations/event/${eventId}/total`);
  console.log('New total:', newTotal.data);
}

test().catch(console.error);
