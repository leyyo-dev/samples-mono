// The A22–A24 variant: the shop publishes and consumes its events on Kafka (`BROKER_KAFKA_*`).
// Leyyo creates the topics and their dead-letter topics itself.
import './index.ts';
import './a22/events.controller.ts';
import './a22/shop.listeners.ts';
import { lifecycle } from '@leyyo/core';
import { BROKER_KAFKA_CONFIG, BrokerKafka } from '@leyyo/broker-kafka';

BrokerKafka.configure(BROKER_KAFKA_CONFIG);

await lifecycle.start();
