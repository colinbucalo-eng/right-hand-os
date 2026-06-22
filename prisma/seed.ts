import {
  AutomationLogStatus,
  ConversationChannel,
  CustomerType,
  ExpenseCategory,
  ExpenseStatus,
  FileCategory,
  InvoiceStatus,
  JobStatus,
  JobPriority,
  LeadPriority,
  LeadSource,
  LeadStatus,
  NotificationType,
  PaymentMethod,
  PaymentStatus,
  PhotoCategory,
  PrismaClient,
  QuoteLineUnit,
  QuoteStatus,
  ReviewSource,
  ReviewStatus,
  ServiceType,
  UserRole,
  VehicleStatus,
  VehicleType,
} from "@prisma/client";

const prisma = new PrismaClient();

async function clearDatabase() {
  await prisma.conversationMessage.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.invoiceLineItem.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.quoteLineItem.deleteMany();
  await prisma.quote.deleteMany();
  await prisma.photo.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.file.deleteMany();
  await prisma.review.deleteMany();
  await prisma.jobAssignment.deleteMany();
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.automationLog.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.serviceAddress.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.vehicle.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.serviceArea.deleteMany();
}

async function main() {
  console.log("Seeding Right Hand Enterprises OS...");

  await clearDatabase();

  // ─── Service Areas ─────────────────────────────────────────────────────────
  const fairfieldArea = await prisma.serviceArea.create({
    data: {
      name: "Fairfield County",
      county: "Fairfield",
      state: "CT",
      zipCodes: [
        "06801", "06810", "06811", "06812", "06820", "06824", "06825",
        "06830", "06831", "06840", "06850", "06851", "06853", "06854",
        "06855", "06856", "06857", "06858", "06860", "06870", "06878",
        "06880", "06883", "06890", "06901", "06902", "06903", "06905",
        "06906", "06907",
      ],
    },
  });

  const westchesterArea = await prisma.serviceArea.create({
    data: {
      name: "Westchester County",
      county: "Westchester",
      state: "NY",
      zipCodes: [
        "10501", "10502", "10503", "10504", "10505", "10506", "10507",
        "10510", "10514", "10517", "10518", "10519", "10520", "10522",
        "10523", "10526", "10527", "10528", "10530", "10532", "10533",
        "10538", "10543", "10546", "10547", "10548", "10549", "10550",
        "10601", "10602", "10603", "10604", "10605", "10606", "10607",
      ],
    },
  });

  // ─── Employees ─────────────────────────────────────────────────────────────
  const alex = await prisma.employee.create({
    data: {
      email: "alex@righthandmove.com",
      firstName: "Alex",
      lastName: "Servidio",
      role: UserRole.OWNER,
      phone: "(203) 309-8062",
      hireDate: new Date("2018-03-15"),
      isActive: true,
    },
  });

  const colin = await prisma.employee.create({
    data: {
      email: "colin@righthandmove.com",
      firstName: "Colin",
      lastName: "Bucalo",
      role: UserRole.OWNER,
      phone: "(203) 555-0142",
      hireDate: new Date("2019-06-01"),
      isActive: true,
    },
  });

  const dispatcher = await prisma.employee.create({
    data: {
      email: "dispatch@righthandmove.com",
      firstName: "Maria",
      lastName: "Reyes",
      role: UserRole.DISPATCHER,
      phone: "(203) 555-0198",
      hireDate: new Date("2022-01-10"),
      isActive: true,
    },
  });

  // ─── Vehicles ──────────────────────────────────────────────────────────────
  const truck26 = await prisma.vehicle.create({
    data: {
      name: "Box Truck 26'",
      make: "Isuzu",
      model: "NPR HD",
      year: 2022,
      licensePlate: "CT-RHE-01",
      vehicleType: VehicleType.BOX_TRUCK,
      serviceTypes: [ServiceType.MOVING, ServiceType.JUNK_REMOVAL],
      status: VehicleStatus.ACTIVE,
      capacityNotes: "26' box, lift gate, 10,000 lb capacity",
      defaultDriverId: alex.id,
    },
  });

  const pickup = await prisma.vehicle.create({
    data: {
      name: "Handyman Pickup",
      make: "Ford",
      model: "F-250",
      year: 2021,
      licensePlate: "CT-RHE-02",
      vehicleType: VehicleType.PICKUP,
      serviceTypes: [ServiceType.HANDYMAN, ServiceType.JUNK_REMOVAL],
      status: VehicleStatus.ACTIVE,
      defaultDriverId: colin.id,
    },
  });

  const pwRig = await prisma.vehicle.create({
    data: {
      name: "Pressure Wash Rig",
      make: "Chevrolet",
      model: "Silverado 3500",
      year: 2023,
      licensePlate: "CT-RHE-03",
      vehicleType: VehicleType.PRESSURE_WASHER_RIG,
      serviceTypes: [ServiceType.PRESSURE_WASHING],
      status: VehicleStatus.ACTIVE,
      capacityNotes: "4000 PSI soft-wash system, 200-gal tank",
    },
  });

  // ─── Customers ─────────────────────────────────────────────────────────────
  const summitCustomer = await prisma.customer.create({
    data: {
      firstName: "James",
      lastName: "Whitfield",
      companyName: "Summit Properties LLC",
      email: "j.whitfield@summitproperties.com",
      phone: "(203) 555-0101",
      customerType: CustomerType.PROPERTY_MANAGER,
      tags: ["VIP", "Repeat"],
      notes: "Preferred contact before 9 AM. Gate code changes monthly.",
      billingAddress: {
        street: "100 Main St",
        city: "Stamford",
        state: "CT",
        zip: "06901",
      },
      serviceAddresses: {
        create: [
          {
            label: "Riverside Portfolio",
            street: "42 Riverside Ave",
            city: "Stamford",
            state: "CT",
            zip: "06905",
            isPrimary: true,
            accessNotes: "Park in rear lot. Contact super on arrival.",
          },
        ],
      },
    },
  });

  const chenCustomer = await prisma.customer.create({
    data: {
      firstName: "Michael",
      lastName: "Chen",
      email: "mchen@gmail.com",
      phone: "(203) 555-0202",
      customerType: CustomerType.RESIDENTIAL,
      tags: ["Repeat"],
      serviceAddresses: {
        create: [
          {
            label: "Primary residence",
            street: "18 Oak Lane",
            city: "Darien",
            state: "CT",
            zip: "06820",
            isPrimary: true,
            accessNotes: "Long driveway. Ring doorbell twice.",
          },
        ],
      },
    },
  });

  const harborviewCustomer = await prisma.customer.create({
    data: {
      firstName: "Patricia",
      lastName: "Morrison",
      companyName: "Harborview Development",
      email: "pm@harborviewdev.com",
      phone: "(203) 555-0303",
      customerType: CustomerType.COMMERCIAL,
      tags: ["Commercial"],
      serviceAddresses: {
        create: [
          {
            label: "Harborview site",
            street: "500 Harbor Blvd",
            city: "Stamford",
            state: "CT",
            zip: "06902",
            isPrimary: true,
          },
        ],
      },
    },
  });

  const bedfordCustomer = await prisma.customer.create({
    data: {
      firstName: "Robert",
      lastName: "Hayes",
      companyName: "Bedford Estate Services",
      email: "rhayes@bedfordestate.com",
      phone: "(914) 555-0404",
      customerType: CustomerType.PROPERTY_MANAGER,
      tags: ["VIP", "Westchester"],
      serviceAddresses: {
        create: [
          {
            label: "Bedford estate",
            street: "12 Guard Hill Rd",
            city: "Bedford",
            state: "NY",
            zip: "10506",
            isPrimary: true,
            accessNotes: "Call gatehouse 15 min before arrival.",
          },
        ],
      },
    },
  });

  const chenAddress = await prisma.serviceAddress.findFirstOrThrow({
    where: { customerId: chenCustomer.id },
  });
  const summitAddress = await prisma.serviceAddress.findFirstOrThrow({
    where: { customerId: summitCustomer.id },
  });
  const harborviewAddress = await prisma.serviceAddress.findFirstOrThrow({
    where: { customerId: harborviewCustomer.id },
  });
  const bedfordAddress = await prisma.serviceAddress.findFirstOrThrow({
    where: { customerId: bedfordCustomer.id },
  });

  // ─── Leads ─────────────────────────────────────────────────────────────────
  const activeLead = await prisma.lead.create({
    data: {
      firstName: "David",
      lastName: "Klein",
      email: "dklein@email.com",
      phone: "(203) 555-0505",
      address: {
        street: "77 Bedford St",
        city: "Stamford",
        state: "CT",
        zip: "06901",
      },
      serviceType: ServiceType.PRESSURE_WASHING,
      source: LeadSource.GOOGLE_ADS,
      sourceDetail: "Spring soft-wash campaign · Fairfield CT",
      status: LeadStatus.QUALIFIED,
      priority: LeadPriority.HIGH,
      estimatedValue: 2400,
      notes: "Full house soft-wash + deck. Wants estimate this week.",
      assignedToId: dispatcher.id,
      createdById: dispatcher.id,
      nextFollowUpAt: new Date("2026-06-22T14:00:00Z"),
    },
  });

  const convertedLead = await prisma.lead.create({
    data: {
      firstName: "James",
      lastName: "Whitfield",
      email: "j.whitfield@summitproperties.com",
      phone: "(203) 555-0101",
      serviceType: ServiceType.MOVING,
      source: LeadSource.REFERRAL,
      sourceDetail: "Riverside Property Group referral",
      status: LeadStatus.WON,
      priority: LeadPriority.NORMAL,
      estimatedValue: 4850,
      assignedToId: alex.id,
      createdById: dispatcher.id,
      convertedAt: new Date("2026-06-10T16:00:00Z"),
      customerId: summitCustomer.id,
    },
  });

  await prisma.customer.update({
    where: { id: summitCustomer.id },
    data: { originatingLeadId: convertedLead.id },
  });

  const lostLead = await prisma.lead.create({
    data: {
      firstName: "Susan",
      lastName: "Walsh",
      phone: "(914) 555-0606",
      serviceType: ServiceType.JUNK_REMOVAL,
      source: LeadSource.YELP,
      status: LeadStatus.LOST,
      priority: LeadPriority.LOW,
      lostReason: "PRICE",
      notes: "Went with competitor. Half-load haul-away.",
      createdById: dispatcher.id,
    },
  });

  // ─── Quotes ─────────────────────────────────────────────────────────────────
  const summitQuote = await prisma.quote.create({
    data: {
      quoteNumber: "Q-2026-0089",
      customerId: summitCustomer.id,
      leadId: convertedLead.id,
      serviceType: ServiceType.MOVING,
      status: QuoteStatus.APPROVED,
      title: "3BR Local Move — Stamford to Darien",
      validUntil: new Date("2026-07-15"),
      subtotal: 4500,
      taxRate: 0.0635,
      taxAmount: 285.75,
      discountAmount: 0,
      total: 4785.75,
      marginTarget: 28,
      notes: "Includes packing materials and floor protection.",
      sentAt: new Date("2026-06-08T10:00:00Z"),
      approvedAt: new Date("2026-06-10T14:30:00Z"),
      createdById: alex.id,
      lineItems: {
        create: [
          {
            description: "3BR local move — 2 crew, 26' truck",
            quantity: 1,
            unit: QuoteLineUnit.FLAT,
            unitPrice: 3200,
            unitCost: 2200,
            total: 3200,
            sortOrder: 0,
          },
          {
            description: "Packing materials & floor protection",
            quantity: 1,
            unit: QuoteLineUnit.FLAT,
            unitPrice: 800,
            unitCost: 350,
            total: 800,
            sortOrder: 1,
          },
          {
            description: "Stairs surcharge (3 flights origin)",
            quantity: 1,
            unit: QuoteLineUnit.FLAT,
            unitPrice: 500,
            unitCost: 200,
            total: 500,
            sortOrder: 2,
          },
        ],
      },
    },
  });

  const harborviewQuote = await prisma.quote.create({
    data: {
      quoteNumber: "Q-2026-0094",
      customerId: harborviewCustomer.id,
      serviceType: ServiceType.PRESSURE_WASHING,
      status: QuoteStatus.SENT,
      title: "Commercial building soft-wash — Harbor Blvd",
      validUntil: new Date("2026-07-01"),
      subtotal: 6800,
      taxRate: 0.0635,
      taxAmount: 431.8,
      total: 7231.8,
      marginTarget: 32,
      sentAt: new Date("2026-06-18T09:00:00Z"),
      createdById: colin.id,
      lineItems: {
        create: [
          {
            description: "Building exterior soft-wash — 4,200 sq ft",
            quantity: 4200,
            unit: QuoteLineUnit.SQFT,
            unitPrice: 1.2,
            unitCost: 0.45,
            total: 5040,
            sortOrder: 0,
          },
          {
            description: "Parking area pressure wash",
            quantity: 1,
            unit: QuoteLineUnit.FLAT,
            unitPrice: 1760,
            unitCost: 680,
            total: 1760,
            sortOrder: 1,
          },
        ],
      },
    },
  });

  // ─── Jobs ───────────────────────────────────────────────────────────────────
  const summitJob = await prisma.job.create({
    data: {
      jobNumber: "RH-2026-0042",
      customerId: summitCustomer.id,
      serviceAddressId: summitAddress.id,
      serviceType: ServiceType.MOVING,
      status: JobStatus.IN_PROGRESS,
      priority: JobPriority.NORMAL,
      title: "3BR Local Move — Stamford to Darien",
      description: "Full-service local move with packing assistance.",
      serviceAddress: {
        street: "42 Riverside Ave",
        city: "Stamford",
        state: "CT",
        zip: "06905",
      },
      serviceDetails: {
        originAddress: "42 Riverside Ave, Stamford, CT 06905",
        destinationAddress: "88 Tokeneke Rd, Darien, CT 06820",
        rooms: 3,
        packingRequired: true,
        truckSize: "26ft",
        stairsOrigin: 3,
        stairsDestination: 1,
      },
      scheduledStart: new Date("2026-06-21T14:00:00Z"),
      scheduledEnd: new Date("2026-06-21T20:00:00Z"),
      actualStart: new Date("2026-06-21T14:15:00Z"),
      vehicleId: truck26.id,
      quoteId: summitQuote.id,
      estimatedRevenue: 4785.75,
      estimatedCost: 3200,
      accessNotes: "Rear lot parking. Elevator at destination.",
      createdById: alex.id,
      assignments: {
        create: [
          { employeeId: alex.id, role: "CREW_LEAD" },
          { employeeId: dispatcher.id, role: "DISPATCH" },
        ],
      },
    },
  });

  const chenJob = await prisma.job.create({
    data: {
      jobNumber: "RH-2026-0038",
      customerId: chenCustomer.id,
      serviceAddressId: chenAddress.id,
      serviceType: ServiceType.JUNK_REMOVAL,
      status: JobStatus.COMPLETED,
      title: "Full truck junk removal — garage cleanout",
      serviceAddress: {
        street: "18 Oak Lane",
        city: "Darien",
        state: "CT",
        zip: "06820",
      },
      serviceDetails: {
        loadSize: "FULL",
        items: "Garage furniture, old appliances, yard debris",
        disposalType: "Mixed — transfer station",
      },
      scheduledStart: new Date("2026-06-19T13:00:00Z"),
      scheduledEnd: new Date("2026-06-19T15:30:00Z"),
      actualStart: new Date("2026-06-19T13:05:00Z"),
      actualEnd: new Date("2026-06-19T15:10:00Z"),
      vehicleId: pickup.id,
      estimatedRevenue: 680,
      estimatedCost: 180,
      createdById: dispatcher.id,
      assignments: {
        create: [{ employeeId: colin.id, role: "CREW_LEAD" }],
      },
    },
  });

  const bedfordJob = await prisma.job.create({
    data: {
      jobNumber: "RH-2026-0035",
      customerId: bedfordCustomer.id,
      serviceAddressId: bedfordAddress.id,
      serviceType: ServiceType.HANDYMAN,
      status: JobStatus.SCHEDULED,
      title: "Deck board replacement & railing repair",
      serviceAddress: {
        street: "12 Guard Hill Rd",
        city: "Bedford",
        state: "NY",
        zip: "10506",
      },
      serviceDetails: {
        tasks: ["Replace 12 deck boards", "Repair west railing", "Stain touch-up"],
        estimatedHours: 6,
        materialsNeeded: true,
      },
      scheduledStart: new Date("2026-06-24T13:00:00Z"),
      scheduledEnd: new Date("2026-06-24T19:00:00Z"),
      vehicleId: pickup.id,
      estimatedRevenue: 1850,
      estimatedCost: 620,
      accessNotes: "Gatehouse call required. Tools via side entrance.",
      createdById: colin.id,
    },
  });

  // ─── Invoices & Payments ───────────────────────────────────────────────────
  const chenInvoice = await prisma.invoice.create({
    data: {
      invoiceNumber: "INV-2026-0148",
      jobId: chenJob.id,
      customerId: chenCustomer.id,
      status: InvoiceStatus.PAID,
      paymentStatus: PaymentStatus.COMPLETED,
      issuedAt: new Date("2026-06-19"),
      dueAt: new Date("2026-07-04"),
      subtotal: 640,
      taxAmount: 40.64,
      total: 680.64,
      amountPaid: 680.64,
      paymentTerms: "Net 15",
      sentAt: new Date("2026-06-19T16:00:00Z"),
      paidAt: new Date("2026-06-20T10:30:00Z"),
      createdById: colin.id,
      lineItems: {
        create: [
          {
            description: "Full truck load — junk removal",
            quantity: 1,
            unit: QuoteLineUnit.LOAD,
            unitPrice: 640,
            total: 640,
            sortOrder: 0,
          },
        ],
      },
      payments: {
        create: [
          {
            amount: 680.64,
            method: PaymentMethod.ZELLE,
            status: PaymentStatus.COMPLETED,
            reference: "ZELLE-CHEN-0620",
            paidAt: new Date("2026-06-20T10:30:00Z"),
            recordedById: colin.id,
          },
        ],
      },
    },
  });

  const summitInvoice = await prisma.invoice.create({
    data: {
      invoiceNumber: "INV-2026-0156",
      jobId: summitJob.id,
      customerId: summitCustomer.id,
      quoteId: summitQuote.id,
      status: InvoiceStatus.SENT,
      paymentStatus: PaymentStatus.PENDING,
      issuedAt: new Date("2026-06-21"),
      dueAt: new Date("2026-07-06"),
      subtotal: 4500,
      taxAmount: 285.75,
      total: 4785.75,
      amountPaid: 0,
      paymentTerms: "Net 15",
      sentAt: new Date("2026-06-21T18:00:00Z"),
      createdById: alex.id,
      lineItems: {
        create: [
          {
            description: "3BR local move — progress billing (50%)",
            quantity: 1,
            unit: QuoteLineUnit.FLAT,
            unitPrice: 4500,
            total: 4500,
            sortOrder: 0,
          },
        ],
      },
    },
  });

  // ─── Expenses ──────────────────────────────────────────────────────────────
  await prisma.expense.createMany({
    data: [
      {
        category: ExpenseCategory.FUEL,
        status: ExpenseStatus.APPROVED,
        amount: 128.4,
        description: "Shell fuel — Box Truck 26' · Crew A",
        vendor: "Shell Stamford",
        expenseDate: new Date("2026-06-21"),
        jobId: summitJob.id,
        serviceType: ServiceType.MOVING,
        submittedById: alex.id,
        approvedById: colin.id,
        approvedAt: new Date("2026-06-21T20:00:00Z"),
      },
      {
        category: ExpenseCategory.DISPOSAL,
        status: ExpenseStatus.APPROVED,
        amount: 95,
        description: "Stamford Transfer Station — dump fees",
        vendor: "Stamford Transfer",
        expenseDate: new Date("2026-06-19"),
        jobId: chenJob.id,
        serviceType: ServiceType.JUNK_REMOVAL,
        submittedById: colin.id,
        approvedById: alex.id,
        approvedAt: new Date("2026-06-19T18:00:00Z"),
      },
      {
        category: ExpenseCategory.MATERIALS,
        status: ExpenseStatus.PENDING,
        amount: 342.18,
        description: "Home Depot — lumber & deck screws",
        vendor: "Home Depot",
        expenseDate: new Date("2026-06-20"),
        jobId: bedfordJob.id,
        serviceType: ServiceType.HANDYMAN,
        submittedById: colin.id,
      },
      {
        category: ExpenseCategory.MARKETING,
        status: ExpenseStatus.APPROVED,
        amount: 850,
        description: "Google Ads — Spring pressure washing campaign",
        vendor: "Google",
        expenseDate: new Date("2026-06-01"),
        serviceType: ServiceType.PRESSURE_WASHING,
        submittedById: colin.id,
        approvedById: alex.id,
        approvedAt: new Date("2026-06-02T09:00:00Z"),
      },
    ],
  });

  // ─── Photos ─────────────────────────────────────────────────────────────────
  await prisma.photo.createMany({
    data: [
      {
        jobId: summitJob.id,
        uploadedById: alex.id,
        category: PhotoCategory.BEFORE,
        storagePath: `job-photos/${summitJob.id}/before-living-room.jpg`,
        bucket: "job-photos",
        filename: "before-living-room.jpg",
        mimeType: "image/jpeg",
        sizeBytes: 1840000,
        caption: "Living room before move — floor protection installed",
        takenAt: new Date("2026-06-21T14:20:00Z"),
      },
      {
        jobId: chenJob.id,
        uploadedById: colin.id,
        category: PhotoCategory.AFTER,
        storagePath: `job-photos/${chenJob.id}/after-garage.jpg`,
        bucket: "job-photos",
        filename: "after-garage.jpg",
        mimeType: "image/jpeg",
        sizeBytes: 2100000,
        caption: "Garage cleared — full truck load",
        takenAt: new Date("2026-06-19T15:00:00Z"),
      },
    ],
  });

  // ─── Files ──────────────────────────────────────────────────────────────────
  await prisma.file.create({
    data: {
      filename: "signed-move-agreement-summit.pdf",
      mimeType: "application/pdf",
      sizeBytes: 245000,
      storagePath: `documents/${summitJob.id}/signed-agreement.pdf`,
      bucket: "documents",
      category: FileCategory.DOCUMENT,
      entityType: "Job",
      entityId: summitJob.id,
      uploadedById: alex.id,
    },
  });

  // ─── Reviews ────────────────────────────────────────────────────────────────
  await prisma.review.createMany({
    data: [
      {
        customerId: chenCustomer.id,
        jobId: chenJob.id,
        rating: 5,
        title: "Fast, professional, spotless",
        content:
          "Colin and the crew were on time, careful, and left the garage cleaner than they found it. Will use again.",
        source: ReviewSource.GOOGLE,
        status: ReviewStatus.PUBLISHED,
        reviewerName: "Michael C.",
        publishedAt: new Date("2026-06-20T14:00:00Z"),
        responseText:
          "Thank you Michael! We're glad we could help. Your Home. In The Right Hands.",
        respondedAt: new Date("2026-06-20T16:00:00Z"),
        respondedById: colin.id,
      },
      {
        customerId: summitCustomer.id,
        rating: 5,
        title: "Our go-to for property turnovers",
        content: "Summit Properties has used Right Hand for three moves this year. Always reliable.",
        source: ReviewSource.INTERNAL,
        status: ReviewStatus.PUBLISHED,
        publishedAt: new Date("2026-05-15T10:00:00Z"),
      },
    ],
  });

  // ─── Conversations ───────────────────────────────────────────────────────────
  const aiConversation = await prisma.conversation.create({
    data: {
      channel: ConversationChannel.AI,
      subject: "Weekly revenue by service line",
      employeeId: alex.id,
      lastMessageAt: new Date("2026-06-21T10:14:00Z"),
      messages: {
        create: [
          {
            role: "user",
            content: "What was our revenue last week by service line?",
            createdAt: new Date("2026-06-21T10:13:00Z"),
          },
          {
            role: "assistant",
            content:
              "Last week (Jun 14–20): Moving $12,400 · Junk Removal $3,280 · Pressure Washing $4,850 · Handyman $2,100. Total collected: $22,630.",
            createdAt: new Date("2026-06-21T10:14:00Z"),
          },
        ],
      },
    },
  });

  await prisma.conversation.create({
    data: {
      channel: ConversationChannel.PHONE,
      subject: "Harborview estimate follow-up",
      customerId: harborviewCustomer.id,
      leadId: activeLead.id,
      employeeId: dispatcher.id,
      lastMessageAt: new Date("2026-06-20T15:30:00Z"),
      messages: {
        create: [
          {
            role: "note",
            content:
              "Called Patricia Morrison — confirmed site walk Thursday 9 AM. Soft-wash scope includes parking area.",
            createdAt: new Date("2026-06-20T15:30:00Z"),
          },
        ],
      },
    },
  });

  // ─── Notifications ─────────────────────────────────────────────────────────
  await prisma.notification.createMany({
    data: [
      {
        employeeId: dispatcher.id,
        type: NotificationType.IN_APP,
        title: "New lead assigned",
        message: "David Klein — Pressure washing in Stamford. Follow up by 2 PM.",
        entityType: "Lead",
        entityId: activeLead.id,
        actionUrl: "/dashboard/leads",
        isRead: false,
      },
      {
        employeeId: alex.id,
        type: NotificationType.IN_APP,
        title: "Invoice sent",
        message: "INV-2026-0156 sent to Summit Properties — $4,785.75",
        entityType: "Invoice",
        entityId: summitInvoice.id,
        actionUrl: "/dashboard/invoices",
        isRead: true,
        readAt: new Date("2026-06-21T19:00:00Z"),
      },
      {
        employeeId: colin.id,
        type: NotificationType.IN_APP,
        title: "Expense pending approval",
        message: "Home Depot materials $342.18 — Bedford deck job",
        entityType: "Expense",
        actionUrl: "/dashboard/expenses",
        isRead: false,
      },
    ],
  });

  // ─── Automation Logs ───────────────────────────────────────────────────────
  await prisma.automationLog.createMany({
    data: [
      {
        automationName: "New Lead Alert",
        triggerType: "LEAD_CREATED",
        status: AutomationLogStatus.SUCCESS,
        entityType: "Lead",
        entityId: activeLead.id,
        startedAt: new Date("2026-06-21T09:05:00Z"),
        completedAt: new Date("2026-06-21T09:05:01Z"),
        durationMs: 842,
        metadata: { notifiedEmployees: [dispatcher.id] },
      },
      {
        automationName: "Daily Schedule Digest",
        triggerType: "SCHEDULED",
        status: AutomationLogStatus.SUCCESS,
        startedAt: new Date("2026-06-21T11:00:00Z"),
        completedAt: new Date("2026-06-21T11:00:03Z"),
        durationMs: 2104,
        metadata: { jobsToday: 6, recipients: [dispatcher.email] },
      },
      {
        automationName: "Stale Lead Escalation",
        triggerType: "LEAD_STALE",
        status: AutomationLogStatus.FAILED,
        entityType: "Lead",
        entityId: lostLead.id,
        startedAt: new Date("2026-06-18T08:00:00Z"),
        completedAt: new Date("2026-06-18T08:00:02Z"),
        durationMs: 1520,
        error: "Resend API timeout — email not delivered",
      },
    ],
  });

  // ─── Activity Logs ─────────────────────────────────────────────────────────
  await prisma.activityLog.createMany({
    data: [
      {
        employeeId: alex.id,
        action: "JOB_STATUS_CHANGED",
        entityType: "Job",
        entityId: summitJob.id,
        summary: "Status changed to IN_PROGRESS",
        metadata: { from: "DISPATCHED", to: "IN_PROGRESS" },
      },
      {
        employeeId: colin.id,
        action: "INVOICE_PAID",
        entityType: "Invoice",
        entityId: chenInvoice.id,
        summary: "Payment recorded — $680.64 via Zelle",
      },
      {
        employeeId: dispatcher.id,
        action: "LEAD_CREATED",
        entityType: "Lead",
        entityId: activeLead.id,
        summary: "New lead from Google Ads — David Klein",
      },
    ],
  });

  console.log("Seed complete.");
  console.log({
    serviceAreas: [fairfieldArea.name, westchesterArea.name],
    employees: [alex.email, colin.email, dispatcher.email],
    customers: 4,
    leads: 3,
    jobs: 3,
    quotes: 2,
    invoices: 2,
    vehicles: [truck26.name, pickup.name, pwRig.name],
    conversations: 2,
    aiConversationId: aiConversation.id,
  });
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
